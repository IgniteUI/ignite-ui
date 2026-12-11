using Microsoft.AspNetCore.StaticFiles;
using Microsoft.Extensions.FileProviders;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>Static file options for files that are edited while the host runs.</summary>
public static class StaticFiles
{
    private static readonly FileExtensionContentTypeProvider ContentTypes = CreateContentTypes();

    /// <summary>Revalidated on every request (304 when unchanged), so a refresh picks up an edit.</summary>
    public static StaticFileOptions NoCache(string requestPath, IFileProvider files) => new()
    {
        RequestPath = requestPath,
        FileProvider = files,
        ContentTypeProvider = ContentTypes,
        OnPrepareResponse = context => context.Context.Response.Headers.CacheControl = "no-cache",
    };

    /// <summary>Never cached: the same URL serves different files depending on the viewer's settings (the jQuery line).</summary>
    public static StaticFileOptions NoStore(string requestPath, IFileProvider files) => new()
    {
        RequestPath = requestPath,
        FileProvider = files,
        ContentTypeProvider = ContentTypes,
        OnPrepareResponse = context => context.Context.Response.Headers.CacheControl = "no-store",
    };

    private static FileExtensionContentTypeProvider CreateContentTypes()
    {
        var types = new FileExtensionContentTypeProvider();
        // The map samples' shapefiles.
        foreach (string extension in new[] { ".shp", ".shx", ".dbf", ".itf" })
        {
            types.Mappings[extension] = "application/octet-stream";
        }
        return types;
    }
}
