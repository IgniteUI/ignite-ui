using System;
using System.IO;
using Infragistics.ThemeExporter.Application;
using Infragistics.ThemeExporter.Application.Themes;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Options;

namespace Infragistics.ThemeExporter.Tests.Fixtures
{
    /// <summary>The app's content root as an IWebHostEnvironment.</summary>
    public sealed class FakeEnvironment : IWebHostEnvironment
    {
        public FakeEnvironment(string contentRoot)
        {
            ContentRootPath = contentRoot;
        }

        public string WebRootPath { get; set; }
        public IFileProvider WebRootFileProvider { get; set; } = new NullFileProvider();
        public string ApplicationName { get; set; } = "Infragistics.ThemeExporter";
        public IFileProvider ContentRootFileProvider { get; set; } = new NullFileProvider();
        public string ContentRootPath { get; set; }
        public string EnvironmentName { get; set; } = "Testing";
    }

    public static class Product
    {
        private static ProductThemes _themes;

        /// <summary>The app project's folder, found above the test's output folder or above this source file.</summary>
        public static string AppContentRoot([System.Runtime.CompilerServices.CallerFilePath] string sourceFile = null)
        {
            foreach (string start in new[] { AppContext.BaseDirectory, Path.GetDirectoryName(sourceFile ?? "") })
            {
                for (string directory = start; !string.IsNullOrEmpty(directory); directory = Path.GetDirectoryName(directory))
                {
                    string candidate = Path.Combine(directory, "ThemeExporter", "Infragistics.ThemeExporter.csproj");
                    if (File.Exists(candidate))
                        return Path.GetDirectoryName(candidate);
                }
            }
            throw new InvalidOperationException("The app's folder (ThemeExporter/Infragistics.ThemeExporter.csproj) was not found above " + AppContext.BaseDirectory);
        }

        /// <summary>The product themes of the app's npm package. Fails with how to get them when they are missing.</summary>
        public static ProductThemes Themes
        {
            get
            {
                if (_themes == null)
                {
                    var themes = new ProductThemes(Options.Create(new ThemeExporterOptions()), new FakeEnvironment(AppContentRoot()));
                    if (!themes.Exists)
                        throw new InvalidOperationException($"The product files are missing at {themes.Root}: run npm ci in {AppContentRoot()} (the licensed npm feed).");
                    _themes = themes;
                }
                return _themes;
            }
        }

        public static ThemeCompiler Compiler()
        {
            return new ThemeCompiler(Themes, new MemoryCache(new MemoryCacheOptions { SizeLimit = 256L * 1024 * 1024 }), Options.Create(new ThemeExporterOptions()));
        }
    }
}
