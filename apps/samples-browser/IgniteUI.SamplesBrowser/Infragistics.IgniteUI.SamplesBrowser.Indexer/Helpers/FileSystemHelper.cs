using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System.IO;

namespace Infragistics.IgniteUI.SamplesBrowser.Indexer.Helpers
{
    public class FileSystemHelper : FileSystemBase
    {
        public string RootPath { get; set; }

        public FileSystemHelper(ResourceStringsHelper resources)
            : base(resources.Config)
        {
            this.RootPath = Path.GetFullPath(resources.SamplesBrowserPath);
        }

        protected override string MapPath(string relativePath)
        {
            relativePath = relativePath.Replace("~\\", "").Replace("/", "\\");
            return Path.Combine(this.RootPath, relativePath);
        }
    }
}
