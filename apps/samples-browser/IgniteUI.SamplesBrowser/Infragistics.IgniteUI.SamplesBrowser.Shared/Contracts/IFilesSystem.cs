
namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface IFileSystem
    {
        string ViewsDirectory { get; }
        string ControllersDirectory { get; }
        string ModelsDirectory { get; }
        string HtmlSourcePath(string p1, string p2);
        string TypeScriptSourcePath(string samplePath, string componentPath);
        string AngularSourcePath(string samplePath, string componentPath);
        string AngularModuleSourcePath(string samplePath, string componentPath);
        string ReactSourcePath(string samplePath, string componentPath);
        string DataFileDirectoryName { get; }
        string DataDirectory { get; }
        string IndexMetadataFile { get; }
        string AppSamplesMetadataFile { get; }
		string MovedLinksMetadataFile { get; }
        string JsMetadataFile { get; }
        string ModelsMetadataFile { get; }
        string MetadataDirectory { get; }
        string ComponentMetadataPath(string componentPath);
        string SampleMetadataPath(string samplePath, string p);
        IConfig Config { get; }
        string ProductSourcePath { get; }
        string ProductMobileSourcePath { get; }
        string[] CombinedJsFiles { get; }
        string[] CombinedCssFiles { get; }
        string GetGettingStartedHelpXml(string filePath);
    }
}
