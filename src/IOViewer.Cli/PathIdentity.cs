using System.Runtime.InteropServices;
using Microsoft.Win32.SafeHandles;

namespace IOViewer.Cli;

/// <summary>Tells whether two paths lead to the same file, however each one is spelled.</summary>
internal static class PathIdentity
{
    private static readonly StringComparison PathComparison =
        OperatingSystem.IsWindows() || OperatingSystem.IsMacOS() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;

    /// <summary>
    /// True when both paths are the same file: relative and absolute spellings, links and junctions on the path
    /// (its parent folders included) and, on Windows, spellings no string comparison resolves (the verbatim and
    /// device prefixes, administrative shares, hard links). Either path may name a file that does not exist yet.
    /// </summary>
    public static bool IsSameFile(string first, string second)
    {
        if (string.Equals(Resolve(Path.GetFullPath(first)), Resolve(Path.GetFullPath(second)), PathComparison))
            return true;

        if (!OperatingSystem.IsWindows() || !File.Exists(first) || !File.Exists(second)) return false;
        try
        {
            return ReadWindowsIdentity(first) == ReadWindowsIdentity(second);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            return false;
        }
    }

    /// <summary>Returns the path with every link and junction on it (including its parent folders) followed.</summary>
    private static string Resolve(string fullPath)
    {
        string path = Path.TrimEndingDirectorySeparator(fullPath);
        string? parent = Path.GetDirectoryName(path);
        if (parent is null)
            return path; // a filesystem root is never a link

        path = Path.Combine(Resolve(parent), Path.GetFileName(path));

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

    [System.Diagnostics.CodeAnalysis.SuppressMessage("Interoperability", "CA1416", Justification = "Called on Windows only.")]
    private static (uint Volume, uint IndexHigh, uint IndexLow) ReadWindowsIdentity(string path)
    {
        // Sharing is fully open so that a file another process holds does not make the comparison fail.
        using SafeFileHandle handle = File.OpenHandle(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete);
        if (!GetFileInformationByHandle(handle, out ByHandleFileInformation info))
            throw new IOException($"cannot read the file identity ({Marshal.GetLastPInvokeError()}).");

        return (info.VolumeSerialNumber, info.FileIndexHigh, info.FileIndexLow);
    }

    [DllImport("kernel32.dll", SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool GetFileInformationByHandle(SafeFileHandle file, out ByHandleFileInformation information);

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
