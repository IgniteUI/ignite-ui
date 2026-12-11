using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using dotless.Core;
using dotless.Core.configuration;
using dotless.Core.Input;
using dotless.Core.Loggers;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Options;

namespace Infragistics.ThemeExporter.Application.Themes
{
    /// <summary>A theme that could not be compiled: the message says why, for the visitor.</summary>
    public sealed class ThemeCompileException : Exception
    {
        public ThemeCompileException(string message) : base(message)
        {
        }
    }

    /// <summary>
    /// Compiles a Bootstrap 3 theme of the product with a visitor's variables into infragistics.theme.css, as the MVC 5 app
    /// did: the theme's infragistics.theme.less with its imports inlined (the variables, ignite-ui-variables, mixins,
    /// framework and every module), compiled by dotless, with icons-styles.css in front.
    ///
    /// Every import is resolved here, from the theme's folder, before dotless sees the LESS; dotless gets a file reader that
    /// refuses every file, so a value can't read one. The variables compiled are the theme's own with the visitor's applied
    /// (<see cref="LessVariables.Merge"/>), so a variable the visitor's file lacks keeps the theme's value. Results are
    /// cached by a hash of the input.
    /// </summary>
    public sealed class ThemeCompiler
    {
        private static readonly Regex ImportStatement = new Regex(@"@import\s*(\([^)]*\))?\s*[""']([^""']+)[""']\s*;", RegexOptions.CultureInvariant);

        private readonly ProductThemes _themes;
        private readonly IMemoryCache _cache;
        private readonly SemaphoreSlim _gate;

        public ThemeCompiler(ProductThemes themes, IMemoryCache cache, IOptions<ThemeExporterOptions> options)
        {
            _themes = themes;
            _cache = cache;
            int concurrency = options.Value.MaxConcurrentCompilations > 0 ? options.Value.MaxConcurrentCompilations : Environment.ProcessorCount;
            _gate = new SemaphoreSlim(concurrency, concurrency);
        }

        /// <summary>
        /// The theme's variables with the visitor's applied, as the customize page shows them and the downloads hold them.
        /// <paramref name="visitor"/> null: the theme's own.
        /// </summary>
        public LessVariables Variables(string theme, LessVariables visitor)
        {
            LessVariables own = LessVariables.Parse(_themes.ReadVariables(ProductThemes.SourceTheme(theme)));
            return visitor == null ? own : LessVariables.Merge(own, visitor);
        }

        /// <summary>infragistics.theme.css of a theme with these variables (from <see cref="Variables"/>).</summary>
        public string Compile(string theme, LessVariables variables)
        {
            string source = ProductThemes.SourceTheme(theme);
            string variablesLess = variables.ToLess();
            string key = "css:" + source + ":" + Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(variablesLess)));
            if (_cache.TryGetValue(key, out string cached))
                return cached;

            _gate.Wait();
            try
            {
                if (_cache.TryGetValue(key, out cached))
                    return cached;
                string folder = _themes.ThemeFolder(source);
                string css = File.ReadAllText(Path.Combine(folder, "icons-styles.css")) + CompileLess(ComposeLess(folder, variablesLess));
                _cache.Set(key, css, new MemoryCacheEntryOptions { Size = css.Length, SlidingExpiration = TimeSpan.FromHours(1) });
                return css;
            }
            finally
            {
                _gate.Release();
            }
        }

        private static readonly Regex CssUrl = new Regex(@"url\(\s*(['""]?)([^'"")]+)\1\s*\)", RegexOptions.CultureInvariant);

        /// <summary>
        /// The CSS for a preview page, which is not in the theme's folder: relative URLs (the theme's images, the
        /// structure's fonts) made absolute against <paramref name="themeFolderUrl"/>, the theme folder's URL ("/…/").
        /// </summary>
        public static string ForPreview(string css, string themeFolderUrl)
        {
            var baseUri = new Uri(new Uri("http://localhost"), themeFolderUrl.EndsWith("/", StringComparison.Ordinal) ? themeFolderUrl : themeFolderUrl + "/");
            return CssUrl.Replace(css, match =>
            {
                string url = match.Groups[2].Value.Trim();
                if (url.StartsWith("/", StringComparison.Ordinal) || url.StartsWith("#", StringComparison.Ordinal) || url.Contains(':'))
                    return match.Value;
                var absolute = new Uri(baseUri, url);
                return "url('" + absolute.PathAndQuery + absolute.Fragment + "')";
            });
        }

        /// <summary>The theme's infragistics.theme.less with every import inlined, the variables in place of variables.less.</summary>
        internal static string ComposeLess(string folder, string variablesLess)
        {
            string theme = File.ReadAllText(Path.Combine(folder, "infragistics.theme.less"));
            var seen = new HashSet<string>(StringComparer.Ordinal);
            string composed = ImportStatement.Replace(theme, match =>
            {
                string name = Normalize(match.Groups[2].Value);
                seen.Add(name);
                switch (name)
                {
                    case "variables":
                        return variablesLess;
                    case "ignite-ui-variables":
                    case "mixins":
                    case "framework":
                        return ReadWithoutImports(folder, name + ".less");
                    case "modules/modules":
                        return ComposeModules(Path.Combine(folder, "modules"));
                    case "icons-styles.css":
                        // A CSS import: put in front of the compiled CSS (Compile).
                        return "";
                    default:
                        throw new InvalidDataException($"infragistics.theme.less imports '{match.Groups[2].Value}', which the theme exporter does not know.");
                }
            });
            foreach (string expected in new[] { "variables", "ignite-ui-variables", "mixins", "framework", "modules/modules" })
            {
                if (!seen.Contains(expected))
                    throw new InvalidDataException($"infragistics.theme.less no longer imports '{expected}'; the theme exporter needs updating for this product version.");
            }
            return composed;
        }

        // modules.less: one import per module, each a file in the modules folder.
        private static string ComposeModules(string modules)
        {
            string list = File.ReadAllText(Path.Combine(modules, "modules.less"));
            return ImportStatement.Replace(list, match =>
            {
                string relative = match.Groups[2].Value;
                if (!relative.EndsWith(".less", StringComparison.Ordinal))
                    relative += ".less";
                string path = SafePath(modules, relative)
                    ?? throw new InvalidDataException($"modules.less imports '{match.Groups[2].Value}', outside its folder.");
                return ReadWithoutImports(Path.GetDirectoryName(path), Path.GetFileName(path));
            });
        }

        private static string ReadWithoutImports(string folder, string file)
        {
            string text = File.ReadAllText(Path.Combine(folder, file));
            if (ImportStatement.IsMatch(text))
                throw new InvalidDataException($"{file} imports other files, which the theme exporter does not inline.");
            return text;
        }

        private static string Normalize(string import)
        {
            string name = import.Replace('\\', '/');
            return name.EndsWith(".less", StringComparison.Ordinal) ? name.Substring(0, name.Length - 5) : name;
        }

        private static string SafePath(string root, string relative)
        {
            string rootFull = Path.GetFullPath(root);
            string full = Path.GetFullPath(Path.Combine(rootFull, relative.Replace('/', Path.DirectorySeparatorChar)));
            string prefix = rootFull.EndsWith(Path.DirectorySeparatorChar) ? rootFull : rootFull + Path.DirectorySeparatorChar;
            return full.StartsWith(prefix, StringComparison.Ordinal) ? full : null;
        }

        // dotless with the MVC 5 app's settings (less its DisableVariableRedefines, which dotless 1.6 no longer has), a file
        // reader that refuses everything, and its errors collected.
        private static string CompileLess(string less)
        {
            var config = new DotlessConfiguration
            {
                MinifyOutput = true,
                ImportAllFilesAsLess = true,
                CacheEnabled = false,
                DisableUrlRewriting = true,
                Web = false,
                LessSource = typeof(RefusingFileReader),
                Logger = typeof(CollectingLogger),
                LogLevel = LogLevel.Error,
            };
            CollectingLogger.Start();
            try
            {
                ILessEngine engine = new EngineFactory(config).GetEngine();
                string css = engine.TransformToCss(less, "infragistics.theme.less");
                string errors = CollectingLogger.Errors;
                if (!engine.LastTransformationSuccessful || string.IsNullOrWhiteSpace(css))
                    throw new ThemeCompileException(string.IsNullOrWhiteSpace(errors) ? "The theme could not be compiled." : errors.Trim());
                return css;
            }
            finally
            {
                CollectingLogger.Stop();
            }
        }

        /// <summary>dotless's file reader: no file can be read. Every import is inlined before compiling.</summary>
        public sealed class RefusingFileReader : IFileReader
        {
            public bool UseCacheDependencies => false;

            public bool DoesFileExist(string fileName) => false;

            public byte[] GetBinaryFileContents(string fileName) => throw new ThemeCompileException("Reading files is not allowed in a theme.");

            public string GetFileContents(string fileName) => throw new ThemeCompileException("Reading files is not allowed in a theme.");
        }

        /// <summary>dotless's logger: the errors of the current compilation, per thread.</summary>
        public sealed class CollectingLogger : ILogger
        {
            [ThreadStatic]
            private static StringBuilder _errors;

            public CollectingLogger()
            {
            }

            public CollectingLogger(LogLevel level)
            {
            }

            internal static string Errors => _errors?.ToString();

            internal static void Start() => _errors = new StringBuilder();

            internal static void Stop() => _errors = null;

            public void Log(LogLevel level, string message)
            {
                if (level >= LogLevel.Error)
                    _errors?.AppendLine(message);
            }

            public void Info(string message)
            {
            }

            public void Info(string message, params object[] args)
            {
            }

            public void Debug(string message)
            {
            }

            public void Debug(string message, params object[] args)
            {
            }

            public void Warn(string message)
            {
            }

            public void Warn(string message, params object[] args)
            {
            }

            public void Error(string message) => _errors?.AppendLine(message);

            public void Error(string message, params object[] args) => _errors?.AppendLine(args == null || args.Length == 0 ? message : string.Format(message, args));
        }
    }
}
