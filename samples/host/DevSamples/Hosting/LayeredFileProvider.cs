using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Primitives;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>
/// Folders laid over each other: a file is served from the first folder that has it, the way build/build.mjs lets
/// the open-source controls win over the licensed modules, which win over the xplatform package. The files are read
/// in place, so an edit shows on the next request.
/// </summary>
/// <remarks>
/// The pages, the loader and the AMD dependencies do not always agree with the files on case
/// (<c>infragistics.dataSource.js</c> is asked for as <c>infragistics.datasource.js</c>). Windows does not mind; on a
/// case-sensitive file system a path that is not found as written is looked up again ignoring case, after every folder
/// has been tried as written.
/// </remarks>
public sealed class LayeredFileProvider : IFileProvider
{
    private readonly (string Root, PhysicalFileProvider Files)[] layers;

    public LayeredFileProvider(IEnumerable<string> roots)
    {
        layers = roots.Where(Directory.Exists)
            .Select(root => Path.GetFullPath(root))
            .Select(root => (root, new PhysicalFileProvider(root)))
            .ToArray();
    }

    /// <summary>The folders that exist, highest precedence first.</summary>
    public IReadOnlyList<string> Roots => layers.Select(layer => layer.Root).ToArray();

    public IFileInfo GetFileInfo(string subpath)
    {
        foreach (var (_, files) in layers)
        {
            var file = files.GetFileInfo(subpath);
            if (file.Exists && !file.IsDirectory)
            {
                return file;
            }
        }
        foreach (var (root, files) in layers)
        {
            string? actual = ResolveIgnoringCase(root, subpath, directory: false);
            if (actual is not null)
            {
                return files.GetFileInfo(actual);
            }
        }
        return new NotFoundFileInfo(subpath);
    }

    /// <summary>The entries of a folder across the layers; a name in a higher layer hides the same name below it.</summary>
    public IDirectoryContents GetDirectoryContents(string subpath)
    {
        var entries = new Dictionary<string, IFileInfo>(StringComparer.OrdinalIgnoreCase);
        foreach (var (root, files) in layers)
        {
            var contents = files.GetDirectoryContents(subpath);
            if (!contents.Exists)
            {
                string? actual = ResolveIgnoringCase(root, subpath, directory: true);
                contents = actual is null ? contents : files.GetDirectoryContents(actual);
            }
            if (!contents.Exists)
            {
                continue;
            }
            foreach (var entry in contents)
            {
                entries.TryAdd(entry.Name, entry);
            }
        }
        return entries.Count == 0 ? NotFoundDirectoryContents.Singleton : new EnumerableDirectoryContents(entries.Values.OrderBy(e => e.Name, StringComparer.Ordinal));
    }

    public IChangeToken Watch(string filter) => NullChangeToken.Singleton;

    /// <summary>The path of <paramref name="subpath"/> under <paramref name="root"/> as it is on disk, ignoring case, or null.</summary>
    internal static string? ResolveIgnoringCase(string root, string subpath, bool directory)
    {
        string[] segments = subpath.Split('/', '\\', StringSplitOptions.RemoveEmptyEntries);
        if (segments.Length == 0 || segments.Any(s => s is "." or ".." || s.Contains(':')))
        {
            return null;
        }
        string current = root;
        for (int i = 0; i < segments.Length; i++)
        {
            bool last = i == segments.Length - 1;
            IEnumerable<string> candidates = last && !directory ? Directory.EnumerateFiles(current) : Directory.EnumerateDirectories(current);
            string? match = candidates.FirstOrDefault(c => string.Equals(Path.GetFileName(c), segments[i], StringComparison.OrdinalIgnoreCase));
            if (match is null)
            {
                return null;
            }
            current = match;
        }
        return Path.GetRelativePath(root, current).Replace('\\', '/');
    }

    private sealed class EnumerableDirectoryContents(IEnumerable<IFileInfo> entries) : IDirectoryContents
    {
        public bool Exists => true;
        public IEnumerator<IFileInfo> GetEnumerator() => entries.GetEnumerator();
        System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator() => GetEnumerator();
    }
}
