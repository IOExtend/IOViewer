using IOViewer.Cli;
using Xunit;

namespace IOViewer.Tests;

// Redirects Console.Out and Console.Error; see ModelAndCliIntegrationTests.
[Collection("Console")]
public sealed class OutputCollisionCliTests : IDisposable
{
    private const string Triangle = "v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n";

    private readonly DirectoryInfo _scratch = Directory.CreateTempSubdirectory("ioviewer-collision-");

    public void Dispose() => _scratch.Delete(recursive: true);

    private string Write(string name, string text)
    {
        string path = Path.Combine(_scratch.FullName, name);
        Directory.CreateDirectory(Path.GetDirectoryName(path)!);
        File.WriteAllText(path, text);
        return path;
    }

    private static (int Code, string Error) Run(params string[] args)
    {
        using var stdout = new StringWriter();
        using var stderr = new StringWriter();
        var origOut = Console.Out;
        var origErr = Console.Error;
        try
        {
            Console.SetOut(stdout);
            Console.SetError(stderr);
            return (Program.Main(args), stderr.ToString());
        }
        finally
        {
            Console.SetOut(origOut);
            Console.SetError(origErr);
        }
    }

    [Fact]
    public void OutputAndJson_SameFile_IsRejectedBeforeWriting()
    {
        string input = Write("one.obj", Triangle);
        string page = Write("review.html", "existing page");
        string sameSpelledOtherwise = Path.Combine(_scratch.FullName, ".", "review.html");

        var (code, error) = Run(input, "-o", page, "--json", sameSpelledOtherwise);

        Assert.Equal(1, code);
        Assert.Contains("are the same file", error);
        Assert.Equal("existing page", File.ReadAllText(page));
    }

    [Fact]
    public void OutputAndJson_SameNewFile_IsRejectedAndNothingIsWritten()
    {
        string input = Write("one.obj", Triangle);
        string page = Path.Combine(_scratch.FullName, "out", "review.html");
        string json = Path.Combine(_scratch.FullName, "out", "sub", "..", "review.html");

        var (code, _) = Run(input, "-o", page, "--json", json);

        Assert.Equal(1, code);
        Assert.False(Directory.Exists(Path.Combine(_scratch.FullName, "out")));
    }

    [Theory]
    [InlineData("-o")]
    [InlineData("--json")]
    public void Output_SameFileAsInput_KeepsTheSource(string option)
    {
        string input = Write("one.obj", Triangle);
        string relativeSpelling = Path.Combine(_scratch.FullName, "sub", "..", "one.obj");

        string[] args = option == "-o"
            ? [input, "-o", relativeSpelling]
            : [input, "-o", Path.Combine(_scratch.FullName, "one.html"), "--json", relativeSpelling];
        var (code, error) = Run(args);

        Assert.Equal(1, code);
        Assert.Contains("is the same file as the input", error);
        Assert.Equal(Triangle, File.ReadAllText(input));
        Assert.False(File.Exists(Path.Combine(_scratch.FullName, "one.html")));
    }

    [Fact]
    public void Output_PositionalSameAsInput_KeepsTheSource()
    {
        string input = Write("one.obj", Triangle);

        var (code, _) = Run(input, input);

        Assert.Equal(1, code);
        Assert.Equal(Triangle, File.ReadAllText(input));
    }

    [Fact]
    public void Output_SameFileAsAddedModel_KeepsTheSource()
    {
        string input = Write("one.obj", Triangle);
        string added = Write("two.obj", Triangle);

        var (code, error) = Run(input, "--add", added, "--placement", "0,0,0,0", "-o", added);

        Assert.Equal(1, code);
        Assert.Contains("two.obj", error);
        Assert.Equal(Triangle, File.ReadAllText(added));
    }

    [Fact]
    public void Json_SameFileAsBcfArchive_KeepsTheArchive()
    {
        string input = Write("one.obj", Triangle);
        string bcf = Write("issues.bcf", "not read before the check");

        var (code, _) = Run(input, "--bcf", bcf, "--json", bcf);

        Assert.Equal(1, code);
        Assert.Equal("not read before the check", File.ReadAllText(bcf));
    }

    [Fact]
    public void Output_ThroughLinkedFolder_KeepsTheSource()
    {
        string input = Write("models/one.obj", Triangle);
        string alias = Path.Combine(_scratch.FullName, "alias");
        if (!TryLink(() => Directory.CreateSymbolicLink(alias, Path.Combine(_scratch.FullName, "models")))) return;

        var (code, _) = Run(input, "-o", Path.Combine(alias, "one.obj"));

        Assert.Equal(1, code);
        Assert.Equal(Triangle, File.ReadAllText(input));
    }

    [Fact]
    public void Output_LinkToInput_KeepsTheSource()
    {
        string input = Write("one.obj", Triangle);
        string link = Path.Combine(_scratch.FullName, "view.html");
        if (!TryLink(() => File.CreateSymbolicLink(link, input))) return;

        var (code, _) = Run(input, "-o", link);

        Assert.Equal(1, code);
        Assert.Equal(Triangle, File.ReadAllText(input));
    }

    [Fact]
    public void Output_ExistingDistinctFile_IsStillReplaced()
    {
        string input = Write("one.obj", Triangle);
        string page = Write("one.html", "old page");
        string json = Write("one.json", "old json");

        var (code, error) = Run(input, "-o", page, "--json", json);

        Assert.True(code == 0, error);
        Assert.Contains("<html", File.ReadAllText(page), StringComparison.OrdinalIgnoreCase);
        Assert.StartsWith("{", File.ReadAllText(json).TrimStart());
        Assert.Equal(Triangle, File.ReadAllText(input));
    }

    [Theory]
    [InlineData("-o")]
    [InlineData("--json")]
    public void Output_HardLinkToInput_KeepsTheSource(string option)
    {
        string input = Write("one.obj", Triangle);
        string link = Path.Combine(_scratch.FullName, "linked.json");
        if (!TryHardLink(input, link)) return;
        string page = Path.Combine(_scratch.FullName, "one.html");

        string[] args = option == "-o" ? [input, "-o", link] : [input, "-o", page, "--json", link];
        var (code, error) = Run(args);

        Assert.Equal(1, code);
        Assert.Contains("is the same file as the input", error);
        Assert.Equal(Triangle, File.ReadAllText(input));
        Assert.False(File.Exists(page));
    }

    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public void Json_IdentityLookupFails_RequiresVerifiedDistinctFiles(bool retrySucceeds)
    {
        if (retrySucceeds && !OperatingSystem.IsWindows()) return;
        string input = Write("one.obj", Triangle);
        string link = Path.Combine(_scratch.FullName, "linked.json");
        if (retrySucceeds) File.WriteAllText(link, "old json");
        else if (!TryHardLink(input, link)) return;
        string page = Path.Combine(_scratch.FullName, "one.html");

        // Isolate the failing native resolver from other CLI tests.
        var context = new System.Runtime.Loader.AssemblyLoadContext(null, isCollectible: true);
        try
        {
            var cli = context.LoadFromAssemblyPath(typeof(Program).Assembly.Location);
            int attempts = 0;
            System.Runtime.InteropServices.NativeLibrary.SetDllImportResolver(cli, (_, _, _) =>
                ++attempts > 1 && retrySucceeds ? IntPtr.Zero : throw new EntryPointNotFoundException());
            var main = cli.EntryPoint!.CreateDelegate<Func<string[], int>>();

            Assert.Equal(retrySucceeds ? 0 : 1, main([input, "-o", page, "--json", link]));
            Assert.Equal(Triangle, File.ReadAllText(input));
            if (retrySucceeds)
            {
                Assert.True(attempts > 1);
                Assert.Contains("<html", File.ReadAllText(page), StringComparison.OrdinalIgnoreCase);
                Assert.StartsWith("{", File.ReadAllText(link).TrimStart());
            }
            else Assert.False(File.Exists(page));
        }
        finally
        {
            context.Unload();
        }
    }

    [Theory]
    [InlineData("x", "::$DATA")]
    [InlineData("linked.json", "::$data")]
    [InlineData("linked.json", ":metadata")]
    public void Json_StreamOfHardLink_IsRejectedBeforeWriting(string name, string suffix)
    {
        if (!OperatingSystem.IsWindows()) return;
        string input = Write("one.obj", Triangle);
        string link = Path.Combine(_scratch.FullName, name);
        if (!TryHardLink(input, link)) return;
        string page = Path.Combine(_scratch.FullName, "one.html");

        var (code, _) = Run(input, "-o", page, "--json", link + suffix);

        Assert.False(File.Exists(input + ":metadata"));
        Assert.Equal(1, code);
        Assert.Equal(Triangle, File.ReadAllText(input));
        Assert.False(File.Exists(page));
    }

    [Theory]
    [InlineData(".")]
    [InlineData(" ")]
    public void Json_UnnamedStreamPreservesHardLinkEnding(string ending)
    {
        if (!OperatingSystem.IsWindows()) return;
        string input = Write("one.obj", Triangle);
        byte[] original = File.ReadAllBytes(input);
        string link = Path.Combine(_scratch.FullName, "linked" + ending);
        string verbatim = @"\\?\" + link;
        string page = Path.Combine(_scratch.FullName, "one.html");
        if (!TryHardLink(input, verbatim)) return;
        try
        {
            var (code, _) = Run(input, "-o", page, "--json", link + "::$DATA");

            Assert.Equal(1, code);
            Assert.Equal(original, File.ReadAllBytes(input));
            Assert.False(File.Exists(page));
        }
        finally
        {
            File.Delete(verbatim);
        }
    }

    [Theory]
    [InlineData(".")]
    [InlineData(" ")]
    public void Json_UnnamedStreamPreservesNewLeafEnding(string ending)
    {
        if (!OperatingSystem.IsWindows()) return;
        string input = Write("one.obj", Triangle);
        string page = Path.Combine(_scratch.FullName, "review.html");
        string exact = @"\\?\" + page + ending;
        string json = page + ending + "::$DATA";
        try
        {
            Assert.Equal(1, Run(input, "-o", exact, "--json", json).Code);
            Assert.False(File.Exists(exact));

            Assert.Equal(0, Run(input, "-o", page, "--json", json).Code);
            Assert.Contains("<html", File.ReadAllText(page), StringComparison.OrdinalIgnoreCase);
            Assert.StartsWith("{", File.ReadAllText(exact).TrimStart());
        }
        finally
        {
            File.Delete(exact);
        }
    }

    [Fact]
    public void Json_UnnamedStreamOfNewPage_IsRejectedBeforeWriting()
    {
        if (!OperatingSystem.IsWindows()) return;
        string input = Write("one.obj", Triangle);
        string page = Path.Combine(_scratch.FullName, "review.html");

        var (code, _) = Run(input, "-o", page, "--json", page + "::$DATA");

        Assert.Equal(1, code);
        Assert.Equal(Triangle, File.ReadAllText(input));
        Assert.False(File.Exists(page));
    }

    [Theory]
    [InlineData(@"\\?\")]
    [InlineData(@"\\.\")]
    public void OutputAndJson_PrefixedSpellingOfNewFile_IsRejected(string prefix)
    {
        if (!OperatingSystem.IsWindows()) return; // the prefixes are Windows path syntax
        string input = Write("one.obj", Triangle);
        string page = Path.Combine(_scratch.FullName, "out", "review.html");

        var (code, error) = Run(input, "-o", page, "--json", prefix + page);

        Assert.Equal(1, code);
        Assert.Contains("are the same file", error);
        Assert.False(File.Exists(page));
    }

    [Theory]
    [InlineData("review.html", "REVIEW.HTML")]
    [InlineData("\u03c2.html", "\u03c3.html")]
    public void OutputAndJson_NewNamesFollowWindowsFolderCaseRules(string first, string second)
    {
        if (!OperatingSystem.IsWindows()) return;
        string input = Write("one.obj", Triangle);
        string page = Write(first, "");
        string json = Path.Combine(_scratch.FullName, second);
        bool same = File.Exists(json);
        File.Delete(page);

        var (code, error) = Run(input, "-o", page, "--json", json);
        if (same)
        {
            Assert.Equal(1, code);
            Assert.False(File.Exists(page));
        }
        else
        {
            Assert.True(code == 0, error);
            Assert.Contains("<html", File.ReadAllText(page), StringComparison.OrdinalIgnoreCase);
            Assert.StartsWith("{", File.ReadAllText(json).TrimStart());
        }
    }

    [Theory]
    [InlineData("LongNameOutput.html", "LONGNA~1.HTM")]
    [InlineData("LongN~Output.html", "LONGN~~1.HTM")]
    public void Json_ShortNameOfNewPage_IsRejected(string longName, string shortName)
    {
        if (!ShortNamesAreMade()) return;
        string input = Write("one.obj", Triangle);
        string page = Path.Combine(_scratch.FullName, longName);

        var (code, error) = Run(input, "-o", page, "--json", Path.Combine(_scratch.FullName, shortName));

        Assert.Equal(1, code);
        Assert.Contains("are the same file", error);
        Assert.False(File.Exists(page));
    }

    [Theory]
    [InlineData("LongFolderName", "LONGFO~1")]
    [InlineData("LongF~Name", "LONGF~~1")]
    public void Json_ShortNameOfNewFolder_IsRejected(string longName, string shortName)
    {
        if (!ShortNamesAreMade()) return;
        string input = Write("one.obj", Triangle);
        string page = Path.Combine(_scratch.FullName, longName, "review.html");

        var (code, error) = Run(input, "-o", page, "--json", Path.Combine(_scratch.FullName, shortName, "review.html"));

        Assert.Equal(1, code);
        Assert.Contains("are the same file", error);
        Assert.False(File.Exists(page));
        Assert.False(Directory.Exists(Path.Combine(_scratch.FullName, longName)));
    }

    [Theory]
    [InlineData("LONGNA~1.HTM", "LongNameOutput.html")]
    [InlineData("LONGFO~1/review.html", "LongFolderName/review.html")]
    public void Output_LiteralShortNameFirst_WritesBothFiles(string first, string second)
    {
        string input = Write("one.obj", Triangle);
        string page = Path.Combine(_scratch.FullName, first);
        string json = Path.Combine(_scratch.FullName, second);

        var (code, error) = Run(input, "-o", page, "--json", json);

        Assert.True(code == 0, error);
        Assert.Contains("<html", File.ReadAllText(page), StringComparison.OrdinalIgnoreCase);
        Assert.StartsWith("{", File.ReadAllText(json).TrimStart());
    }

    [Theory]
    [InlineData("x", false)]
    [InlineData("xy", false)]
    [InlineData("xy", true)]
    public void Json_ShortStem_RejectsReportedAliasButAllowsDistinctName(string stem, bool extendSuffix)
    {
        if (!ShortNamesAreMade()) return;
        string page = Write(stem + ".html", "");
        string alias = ShortName(page);
        File.Delete(page);
        string input = Write("one.obj", Triangle);

        var (code, _) = Run(input, "-o", page, "--json", Path.Combine(_scratch.FullName, alias));

        Assert.Equal(1, code);
        Assert.False(File.Exists(page));

        string distinct = extendSuffix ? alias.Insert(alias.IndexOf('.'), "1") : stem + "~1.HTM";
        string json = Path.Combine(_scratch.FullName, distinct);
        Assert.Equal(0, Run(input, "-o", page, "--json", json).Code);
        Assert.Contains("<html", File.ReadAllText(page), StringComparison.OrdinalIgnoreCase);
        Assert.StartsWith("{", File.ReadAllText(json).TrimStart());
    }

    [Theory]
    [InlineData(false, "RésuméOutput.html")]
    [InlineData(true, "RésuméFolder")]
    [InlineData(false, "..abcdef")]
    [InlineData(true, "..abcdef")]
    public void Json_ReportedShortNameOfComponent_IsRejectedBeforeWriting(bool folder, string name)
    {
        if (!ShortNamesAreMade()) return;
        string probe = Path.Combine(_scratch.FullName, name);
        if (folder) Directory.CreateDirectory(probe);
        else File.WriteAllText(probe, "");
        string alias = Path.Combine(_scratch.FullName, ShortName(probe));
        if (folder) Directory.Delete(probe);
        else File.Delete(probe);

        string input = Write("one.obj", Triangle);
        string page = folder ? Path.Combine(probe, "review.html") : probe;
        string json = folder ? Path.Combine(alias, "review.html") : alias;
        var (code, error) = Run(input, "-o", page, "--json", json);

        Assert.Equal(1, code);
        Assert.Contains("are the same file", error);
        Assert.False(File.Exists(page));
        Assert.False(Directory.Exists(probe));
    }

    [Fact]
    public void Json_UnrelatedShortName_IsWritten()
    {
        string input = Write("one.obj", Triangle);
        string page = Path.Combine(_scratch.FullName, "LongNameOutput.html");
        string json = Path.Combine(_scratch.FullName, "OTHERN~1.JSO");

        var (code, error) = Run(input, "-o", page, "--json", json);

        Assert.True(code == 0, error);
        Assert.Contains("<html", File.ReadAllText(page), StringComparison.OrdinalIgnoreCase);
        Assert.StartsWith("{", File.ReadAllText(json).TrimStart());
    }

    [Theory]
    [InlineData("-o")]
    [InlineData("--json")]
    public void Output_EmptyOrBlank_CannotBeWritten(string option)
    {
        string input = Write("one.obj", Triangle);
        string page = Path.Combine(_scratch.FullName, "one.html");

        foreach (string bad in OperatingSystem.IsWindows() ? new[] { "", "   " } : [""])
        {
            if (option == "--json" && bad.Length == 0) continue; // an empty --json writes no JSON
            string[] args = option == "-o" ? [input, "-o", bad] : [input, "-o", page, "--json", bad];
            var (code, error) = Run(args);

            Assert.Equal(3, code);
            Assert.Contains("Failed to export", error);
            Assert.False(File.Exists(page));
        }
    }

    [Theory]
    [InlineData("LONGNA~1.HTM", "LongNameOutput.html", true)]
    [InlineData("longna~2.htm", "LongNameOutput.html", true)]
    [InlineData("LONGN~~1.HTM", "LongN~Output.html", true)]
    [InlineData("LONGFO~1", "LongFolderName", true)]
    [InlineData("LO1A2B~1.HTM", "LongNameOutput.html", true)]
    [InlineData("X1A2B~1.HTM", "x.html", true)]
    [InlineData("XY1A2B~11.HTM", "xy.html", false)]
    [InlineData("X~1.HTM", "x.html", false)]
    [InlineData("RSUMOU~1.HTM", "RésuméOutput.html", true)]
    [InlineData("RSUMFO~1", "RésuméFolder", true)]
    [InlineData("ABCDEF~1", "..abcdef", true)]
    [InlineData("OTHERN~1.JSO", "LongNameOutput.html", false)]
    [InlineData("LONGNA~1.JSO", "LongNameOutput.html", false)]
    [InlineData("LONGNA~1", "LongNameOutput.html", false)]
    [InlineData("REVIEW~1.HTM", "review.htm", false)]
    [InlineData("LongNameOutput.html", "LongNameOutput.html", false)]
    public void ShortNameForm_MatchesOnlyNamesItCouldStandFor(string shortName, string longName, bool expected)
    {
        Assert.Equal(expected, PathIdentity.CouldBeShortName(shortName, longName));
    }

    // Short names depend on a volume setting; a run on a volume that makes none skips these checks.
    private bool ShortNamesAreMade()
    {
        if (!OperatingSystem.IsWindows()) return false;
        string probe = Write("ShortNameProbeFile.txt", "");
        try
        {
            return !string.Equals(ShortName(probe), Path.GetFileName(probe), StringComparison.OrdinalIgnoreCase);
        }
        finally
        {
            File.Delete(probe);
        }
    }

    private static string ShortName(string path)
    {
        char[] buffer = new char[1024];
        uint length = GetShortPathNameW(path, buffer, (uint)buffer.Length);
        Assert.InRange(length, 1u, (uint)buffer.Length - 1);
        return Path.GetFileName(new string(buffer, 0, (int)length));
    }

    private static bool TryHardLink(string existing, string link)
    {
        bool made = OperatingSystem.IsWindows()
            ? CreateHardLinkW(link, existing, IntPtr.Zero)
            : UnixLink(Utf8(existing), Utf8(link)) == 0;
        return made && File.Exists(link);
    }

    [System.Runtime.InteropServices.DllImport("kernel32.dll", CharSet = System.Runtime.InteropServices.CharSet.Unicode, SetLastError = true)]
    private static extern uint GetShortPathNameW(string longPath, char[] shortPath, uint bufferLength);

    [System.Runtime.InteropServices.DllImport("kernel32.dll", CharSet = System.Runtime.InteropServices.CharSet.Unicode, SetLastError = true)]
    [return: System.Runtime.InteropServices.MarshalAs(System.Runtime.InteropServices.UnmanagedType.Bool)]
    private static extern bool CreateHardLinkW(string fileName, string existingFileName, IntPtr securityAttributes);

    [System.Runtime.InteropServices.DllImport("libc", EntryPoint = "link", SetLastError = true)]
    private static extern int UnixLink(byte[] oldPath, byte[] newPath);

    private static byte[] Utf8(string path) => System.Text.Encoding.UTF8.GetBytes(path + "\0");

    // Making a link needs a privilege on Windows that a test run may not have; such a run skips the check.
    private static bool TryLink(Action link)
    {
        try
        {
            link();
            return true;
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && ex is IOException or UnauthorizedAccessException)
        {
            return false;
        }
    }
}
