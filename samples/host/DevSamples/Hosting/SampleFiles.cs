using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Primitives;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>
/// /samples: the folder of the sample pages, as it is on disk, except this host. Only files with a known content type
/// are served, so the old server-side code in the tree (.cs, .config, .php, …) is not.
/// </summary>
public static class SampleFiles
{
    public static void MapSampleFiles(this IApplicationBuilder app, ProductSources sources)
    {
        var files = new ExcludingFileProvider(new LayeredFileProvider([sources.SamplesRoot]), "host");
        app.UseStaticFiles(StaticFiles.NoCache("/samples", files));
    }

    private sealed class ExcludingFileProvider(IFileProvider inner, string excludedFolder) : IFileProvider
    {
        public IFileInfo GetFileInfo(string subpath) => Excluded(subpath) ? new NotFoundFileInfo(subpath) : inner.GetFileInfo(subpath);

        public IDirectoryContents GetDirectoryContents(string subpath) => Excluded(subpath) ? NotFoundDirectoryContents.Singleton : inner.GetDirectoryContents(subpath);

        public IChangeToken Watch(string filter) => NullChangeToken.Singleton;

        private bool Excluded(string subpath)
        {
            string first = subpath.TrimStart('/', '\\').Split('/', '\\')[0];
            return first.Equals(excludedFolder, StringComparison.OrdinalIgnoreCase);
        }
    }
}
