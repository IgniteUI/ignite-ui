using IgniteUI.DevSamples.Hosting;

namespace IgniteUI.DevSamples.Tests;

[TestClass]
public sealed class LayeredFileProviderTests
{
    private string root = "";

    [TestInitialize]
    public void CreateLayers()
    {
        root = Path.Combine(Path.GetTempPath(), "devsamples-layers-" + Guid.NewGuid().ToString("N"));
        Write("high/modules/both.js", "high");
        Write("low/modules/both.js", "low");
        Write("low/modules/only-low.js", "low");
        Write("low/CaseFolder/Mixed.Case.js", "mixed");
    }

    [TestCleanup]
    public void DeleteLayers() => Directory.Delete(root, recursive: true);

    [TestMethod]
    public void AFileInAHigherLayerHidesTheSameFileBelow()
    {
        var files = Layers();
        Assert.AreEqual("high", Read(files, "modules/both.js"));
        Assert.AreEqual("low", Read(files, "modules/only-low.js"));
        Assert.IsFalse(files.GetFileInfo("modules/missing.js").Exists);
    }

    [TestMethod]
    public void APathIsFoundIgnoringCase()
    {
        Assert.AreEqual("CaseFolder/Mixed.Case.js", LayeredFileProvider.ResolveIgnoringCase(Path.Combine(root, "low"), "casefolder/mixed.case.js", directory: false));
        Assert.AreEqual("CaseFolder", LayeredFileProvider.ResolveIgnoringCase(Path.Combine(root, "low"), "CASEFOLDER", directory: true));
        Assert.IsNull(LayeredFileProvider.ResolveIgnoringCase(Path.Combine(root, "low"), "casefolder/other.js", directory: false));
        Assert.AreEqual("mixed", Read(Layers(), "CASEFOLDER/MIXED.CASE.JS"));
    }

    [TestMethod]
    public void APathOutOfTheLayerIsNotResolved()
    {
        Write("outside.js", "outside");
        Assert.IsNull(LayeredFileProvider.ResolveIgnoringCase(Path.Combine(root, "low"), "../outside.js", directory: false));
        Assert.IsFalse(Layers().GetFileInfo("../outside.js").Exists);
    }

    [TestMethod]
    public void AFolderListsTheEntriesOfEveryLayerOnce()
    {
        var names = Layers().GetDirectoryContents("modules").Select(f => f.Name).ToList();
        CollectionAssert.AreEquivalent(new[] { "both.js", "only-low.js" }, names);
    }

    [TestMethod]
    public void AMissingLayerIsSkipped()
    {
        var files = new LayeredFileProvider([Path.Combine(root, "none"), Path.Combine(root, "low")]);
        Assert.AreEqual(1, files.Roots.Count);
        Assert.AreEqual("low", Read(files, "modules/both.js"));
    }

    private LayeredFileProvider Layers() => new([Path.Combine(root, "high"), Path.Combine(root, "low")]);

    private void Write(string relative, string content)
    {
        string path = Path.Combine(root, relative);
        Directory.CreateDirectory(Path.GetDirectoryName(path)!);
        File.WriteAllText(path, content);
    }

    private static string Read(LayeredFileProvider files, string path)
    {
        var file = files.GetFileInfo(path);
        Assert.IsTrue(file.Exists, $"{path} was not found.");
        using var reader = new StreamReader(file.CreateReadStream());
        return reader.ReadToEnd();
    }
}
