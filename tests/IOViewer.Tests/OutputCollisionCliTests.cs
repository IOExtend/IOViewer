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
