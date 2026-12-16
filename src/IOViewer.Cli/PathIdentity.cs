using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.Win32.SafeHandles;

namespace IOViewer.Cli;

/// <summary>Tells whether two paths lead to the same file, however each one is spelled.</summary>
internal static partial class PathIdentity
{
    private static readonly StringComparison PathComparison =
        OperatingSystem.IsMacOS() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;

    /// <summary>
    /// True when both paths are, or would become, the same file. Two existing files are compared by file identity
    /// (volume and file index on Windows, device and inode on Linux and macOS), which covers hard links, links and
    /// junctions anywhere on the path and, on Windows, the verbatim and device prefixes, administrative shares and
    /// 8.3 short names. A path that does not exist yet is compared through its nearest existing folder, by identity,
    /// and the names below that folder. On Windows creating the first output can claim the second name as an
    /// 8.3 alias, but a literal short name created first is already taken when the long name is created.
    /// </summary>
    public static bool IsSameFile(string first, string second)
    {
        string a = Path.GetFullPath(first);
        string b = Path.GetFullPath(second);
        // Removing ::$DATA can expose a trailing dot or space that Win32 would then trim.
        bool aExists = File.Exists(a), bExists = File.Exists(b);
        if (aExists && bExists)
            return SameIdentity(a, b);
        if (aExists != bExists)
            // An existing file has all its names already; a name that leads nowhere cannot be one of them.
            return string.Equals(a, b, PathComparison);

        a = Resolve(a);
        b = Resolve(b);
        var (folderA, restA) = SplitAtExistingFolder(a);
        var (folderB, restB) = SplitAtExistingFolder(b);
        if (restA.Count != restB.Count) return string.Equals(a, b, PathComparison);
        for (int i = 0; i < restA.Count; i++)
        {
            if (!SameName(folderA, restA[i], restB[i])) return false;
        }

        return SameIdentity(folderA, folderB);
    }

    /// <summary>
    /// True when <paramref name="shortName"/> has the form of an 8.3 short name that Windows could give a file or
    /// folder created as <paramref name="longName"/> in the same folder: the first characters of the long name,
    /// <c>~</c> and a number, and the first three characters of its extension. A long name that is itself a valid
    /// 8.3 name gets no short name. Windows uses the hashed form immediately for stems shorter than three
    /// characters and after four collisions for longer stems.
    /// </summary>
    internal static bool CouldBeShortName(string shortName, string longName)
    {
        Match match = ShortNamePattern().Match(shortName);
        if (!match.Success || IsValidShortName(longName)) return false;

        longName = longName.TrimStart('.');
        int dot = longName.LastIndexOf('.');
        string longBase = ToShortNameChars(dot > 0 ? longName[..dot] : longName);
        string longExtension = ToShortNameChars(dot > 0 ? longName[(dot + 1)..] : "");
        if (longExtension.Length > 3) longExtension = longExtension[..3];
        if (!string.Equals(match.Groups["ext"].Value, longExtension, StringComparison.OrdinalIgnoreCase)) return false;

        string prefix = match.Groups["base"].Value;
        int digits = match.Groups["n"].Value.Length;
        if (prefix.Length + 1 + digits > 8) return false;
        if (longBase.Length >= 3 && prefix.Length == Math.Min(longBase.Length, 7 - digits)
            && longBase.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            return true;

        // Hashed form: up to two characters of the long name and four hexadecimal digits.
        int kept = Math.Min(2, longBase.Length);
        return prefix.Length == kept + 4
            && longBase.StartsWith(prefix[..kept], StringComparison.OrdinalIgnoreCase)
            && prefix[kept..].All(Uri.IsHexDigit);
    }

    [GeneratedRegex(@"^(?<base>[^. ]{1,6})~(?<n>[1-9][0-9]{0,5})(?:\.(?<ext>[^. ]{1,3}))?$", RegexOptions.CultureInvariant)]
    private static partial Regex ShortNamePattern();

    private static bool IsValidShortName(string name)
    {
        int dot = name.IndexOf('.');
        string stem = dot < 0 ? name : name[..dot];
        string extension = dot < 0 ? "" : name[(dot + 1)..];
        return stem.Length is > 0 and <= 8 && extension.Length <= 3 && !extension.Contains('.')
            && (stem + extension).All(c => c > ' ' && c < 0x7F && !"\"*+,/:;<=>?[\\]|".Contains(c));
    }

    // NTFS omits non-ASCII characters, spaces and dots before selecting the short-name prefix.
    private static string ToShortNameChars(string part)
    {
        var builder = new StringBuilder(part.Length);
        foreach (char c in part)
        {
            if (c is ' ' or '.' or >= '\u007F') continue;
            builder.Append("+,;=[]".Contains(c) ? '_' : char.ToUpperInvariant(c));
        }
        return builder.ToString();
    }

    private static bool SameName(string folder, string first, string second)
    {
        if (!OperatingSystem.IsWindows()) return string.Equals(first, second, PathComparison);
        if (first == second) return true;
        // Use the Windows uppercase table rather than the runtime's Unicode case folding.
        const int CstrEqual = 2;
        if (CompareStringOrdinal(first, first.Length, second, second.Length, true) == CstrEqual)
            return !IsCaseSensitive(folder);
        return CouldBeShortName(second, first);
    }

    private static bool IsCaseSensitive(string folder)
    {
        const int FileCaseSensitiveInfo = 23;
        const uint FileReadAttributes = 0x80;
        using SafeFileHandle handle = CreateFileW(folder, FileReadAttributes, FileShareAll, IntPtr.Zero,
            OpenExisting, FileFlagBackupSemantics, IntPtr.Zero);
        byte[] flags = new byte[4];
        return !handle.IsInvalid && GetFileInformationByHandleEx(handle, FileCaseSensitiveInfo, flags, 4)
            && (flags[0] & 1) != 0;
    }

    /// <summary>The nearest folder of the path that exists, and the names below it that do not, in order.</summary>
    private static (string Folder, List<string> Missing) SplitAtExistingFolder(string fullPath)
    {
        bool verbatim = OperatingSystem.IsWindows() && fullPath.StartsWith(@"\\?\", StringComparison.Ordinal);
        var rest = new List<string>();
        string path = Path.TrimEndingDirectorySeparator(fullPath);
        while (!Directory.Exists(path) && Path.GetDirectoryName(path) is { } parent)
        {
            string name = Path.GetFileName(path);
            if (OperatingSystem.IsWindows())
            {
                // Dots and spaces before the stream suffix are not trailing characters.
                if (!verbatim) name = name.TrimEnd('.', ' ');
                const string unnamedStream = "::$DATA";
                if (name.EndsWith(unnamedStream, StringComparison.OrdinalIgnoreCase))
                    name = name[..^unnamedStream.Length];
            }
            rest.Insert(0, name);
            path = parent;
        }
        return (path, rest);
    }

    /// <summary>Returns the path with every link and junction on it (including its parent folders) followed.</summary>
    private static string Resolve(string fullPath)
    {
        string path = Path.TrimEndingDirectorySeparator(fullPath);
        string? parent = Path.GetDirectoryName(path);
        if (parent is null)
            return path; // a filesystem root is never a link

        path = Path.Join(Resolve(parent), Path.GetFileName(path));

        FileSystemInfo info = Directory.Exists(path) ? new DirectoryInfo(path) : new FileInfo(path);
        FileSystemInfo? target;
        try
        {
            // A link whose target is missing still names that target, so an output through it is caught too.
            target = info.LinkTarget is null ? null : info.ResolveLinkTarget(returnFinalTarget: true);
        }
        catch (IOException)
        {
            return path; // a link cycle or a link that cannot be read
        }

        // The target may sit below another link; resolving it again ends because a final target is not a link.
        return target is null ? path : Resolve(target.FullName);
    }

    private static bool SameIdentity(string first, string second)
    {
        // Retry both paths together: different APIs need not encode the device or file ID alike.
        bool? same = OperatingSystem.IsWindows() ? Compare(WindowsIdentity) ?? Compare(WindowsExtendedIdentity)
            : OperatingSystem.IsLinux() ? Compare(LinuxIdentity) ?? Compare(LinuxStatIdentity)
            : OperatingSystem.IsMacOS() ? Compare(MacIdentity) : null;
        return same ?? throw new IOException($"Cannot verify file identities for '{first}' and '{second}'.");

        bool? Compare<T>(Func<string, T?> lookup) where T : struct, IEquatable<T>
        {
            try
            {
                return lookup(first) is { } a && lookup(second) is { } b ? a.Equals(b) : null;
            }
            catch (Exception ex) when (ex is DllNotFoundException or EntryPointNotFoundException)
            {
                return null;
            }
        }
    }

    private static (ulong, ulong, ulong)? WindowsExtendedIdentity(string path)
    {
        const int FileIdInfo = 18;
        using SafeFileHandle handle = CreateFileW(path, 0, FileShareAll, IntPtr.Zero, OpenExisting, FileFlagBackupSemantics, IntPtr.Zero);
        // FILE_ID_INFO: 64-bit volume serial number followed by a 128-bit file ID.
        byte[] buffer = new byte[24];
        if (handle.IsInvalid || !GetFileInformationByHandleEx(handle, FileIdInfo, buffer, (uint)buffer.Length)) return null;
        return (BitConverter.ToUInt64(buffer, 0), BitConverter.ToUInt64(buffer, 8), BitConverter.ToUInt64(buffer, 16));
    }

    [System.Diagnostics.CodeAnalysis.SuppressMessage("Interoperability", "CA1416", Justification = "Called on Windows only.")]
    private static (ulong, ulong)? WindowsIdentity(string path)
    {
        // Sharing is fully open so that a file another process holds does not make the comparison fail; backup
        // semantics lets the same call open a folder.
        using SafeFileHandle handle = CreateFileW(path, 0, FileShareAll, IntPtr.Zero, OpenExisting, FileFlagBackupSemantics, IntPtr.Zero);
        if (handle.IsInvalid || !GetFileInformationByHandle(handle, out ByHandleFileInformation info))
            return null;
        return (info.VolumeSerialNumber, ((ulong)info.FileIndexHigh << 32) | info.FileIndexLow);
    }

    private static (ulong, ulong)? LinuxIdentity(string path)
    {
        const int AtFdCwd = -100;
        const uint StatxIno = 0x100;
        byte[] buffer = new byte[256];
        if (LinuxStatx(AtFdCwd, NullTerminated(path), 0, StatxIno, buffer) != 0) return null;
        if ((BitConverter.ToUInt32(buffer, 0) & StatxIno) == 0) return null;
        // struct statx: stx_ino at 32, stx_dev_major and stx_dev_minor at 136 and 140.
        ulong device = ((ulong)BitConverter.ToUInt32(buffer, 136) << 32) | BitConverter.ToUInt32(buffer, 140);
        return (device, BitConverter.ToUInt64(buffer, 32));
    }

    private static (ulong, ulong)? LinuxStatIdentity(string path)
    {
        // On these ABIs struct stat starts with 64-bit st_dev and st_ino.
        if (RuntimeInformation.ProcessArchitecture is not (Architecture.X64 or Architecture.Arm64)) return null;
        byte[] buffer = new byte[256];
        if (LinuxStat(NullTerminated(path), buffer) != 0) return null;
        return (BitConverter.ToUInt64(buffer, 0), BitConverter.ToUInt64(buffer, 8));
    }

    private static (ulong, ulong)? MacIdentity(string path)
    {
        byte[] buffer = new byte[256];
        int result = RuntimeInformation.ProcessArchitecture switch
        {
            Architecture.Arm64 => MacStat(NullTerminated(path), buffer),
            Architecture.X64 => MacStatInode64(NullTerminated(path), buffer),
            _ => -1,
        };
        if (result != 0) return null;
        // struct stat (64-bit inodes): int32 st_dev at 0, uint64 st_ino at 8.
        return (BitConverter.ToUInt32(buffer, 0), BitConverter.ToUInt64(buffer, 8));
    }

    private static byte[] NullTerminated(string path)
    {
        byte[] bytes = new byte[Encoding.UTF8.GetByteCount(path) + 1];
        Encoding.UTF8.GetBytes(path, bytes);
        return bytes;
    }

    private const uint FileShareAll = 0x7;
    private const uint OpenExisting = 3;
    private const uint FileFlagBackupSemantics = 0x02000000;

    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, ExactSpelling = true)]
    private static extern int CompareStringOrdinal(string first, int firstLength, string second, int secondLength, bool ignoreCase);

    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern SafeFileHandle CreateFileW(string fileName, uint desiredAccess, uint shareMode, IntPtr securityAttributes,
        uint creationDisposition, uint flagsAndAttributes, IntPtr templateFile);

    [DllImport("kernel32.dll", SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool GetFileInformationByHandle(SafeFileHandle file, out ByHandleFileInformation information);

    [DllImport("kernel32.dll", SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool GetFileInformationByHandleEx(SafeFileHandle file, int infoClass, [Out] byte[] buffer, uint size);

    [DllImport("libc", EntryPoint = "stat", SetLastError = true)]
    private static extern int LinuxStat(byte[] path, [Out] byte[] buffer);

    [DllImport("libc", EntryPoint = "statx", SetLastError = true)]
    private static extern int LinuxStatx(int dirfd, byte[] pathname, int flags, uint mask, byte[] statxbuf);

    [DllImport("libSystem.dylib", EntryPoint = "stat", SetLastError = true)]
    private static extern int MacStat(byte[] path, byte[] buffer);

    [DllImport("libSystem.dylib", EntryPoint = "stat$INODE64", SetLastError = true)]
    private static extern int MacStatInode64(byte[] path, byte[] buffer);

    // BY_HANDLE_FILE_INFORMATION; the three file times are kept as pairs of 32-bit values to match the native packing.
    [StructLayout(LayoutKind.Sequential)]
    private struct ByHandleFileInformation
    {
        public uint FileAttributes;
        public uint CreationTimeLow;
        public uint CreationTimeHigh;
        public uint LastAccessTimeLow;
        public uint LastAccessTimeHigh;
        public uint LastWriteTimeLow;
        public uint LastWriteTimeHigh;
        public uint VolumeSerialNumber;
        public uint FileSizeHigh;
        public uint FileSizeLow;
        public uint NumberOfLinks;
        public uint FileIndexHigh;
        public uint FileIndexLow;
    }
}
