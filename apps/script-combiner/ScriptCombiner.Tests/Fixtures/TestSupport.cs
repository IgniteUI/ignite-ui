using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Application;
using Infragistics.ScriptCombiner.Application.Products;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;

namespace Infragistics.ScriptCombiner.Tests.Fixtures
{
    /// <summary>An HTTP handler that answers from a function and records the requests.</summary>
    public sealed class FakeHttpHandler : HttpMessageHandler
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _answer;

        public FakeHttpHandler(Func<HttpRequestMessage, HttpResponseMessage> answer)
        {
            _answer = answer;
        }

        public List<HttpRequestMessage> Requests { get; } = new List<HttpRequestMessage>();

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            lock (Requests)
                Requests.Add(request);
            HttpResponseMessage response = _answer(request) ?? new HttpResponseMessage(HttpStatusCode.NotFound);
            response.RequestMessage = request;
            return Task.FromResult(response);
        }

        public static HttpResponseMessage Json(string json)
        {
            return new HttpResponseMessage(HttpStatusCode.OK) { Content = new StringContent(json, System.Text.Encoding.UTF8, "application/json") };
        }

        public static HttpResponseMessage Bytes(byte[] bytes)
        {
            return new HttpResponseMessage(HttpStatusCode.OK) { Content = new ByteArrayContent(bytes) };
        }
    }

    /// <summary>An IHttpClientFactory whose clients all go through one handler.</summary>
    public sealed class FakeHttpClientFactory : IHttpClientFactory
    {
        private readonly HttpMessageHandler _handler;

        public FakeHttpClientFactory(HttpMessageHandler handler)
        {
            _handler = handler;
        }

        public HttpClient CreateClient(string name)
        {
            return new HttpClient(_handler, disposeHandler: false);
        }
    }

    /// <summary>A temporary folder, deleted on dispose.</summary>
    public sealed class TemporaryFolder : IDisposable
    {
        public TemporaryFolder()
        {
            Path = System.IO.Path.Combine(System.IO.Path.GetTempPath(), "sc-tests-" + Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(Path);
        }

        public string Path { get; }

        public void Dispose()
        {
            try
            {
                Directory.Delete(Path, recursive: true);
            }
            catch (IOException)
            {
            }
            catch (UnauthorizedAccessException)
            {
            }
        }
    }

    /// <summary>The app's content root as an IWebHostEnvironment: descriptions.xml is read from it.</summary>
    public sealed class FakeEnvironment : IWebHostEnvironment
    {
        public FakeEnvironment(string contentRoot)
        {
            ContentRootPath = contentRoot;
        }

        public string WebRootPath { get; set; }
        public IFileProvider WebRootFileProvider { get; set; } = new NullFileProvider();
        public string ApplicationName { get; set; } = "Infragistics.ScriptCombiner";
        public IFileProvider ContentRootFileProvider { get; set; } = new NullFileProvider();
        public string ContentRootPath { get; set; }
        public string EnvironmentName { get; set; } = "Testing";
    }

    public static class Stores
    {
        /// <summary>A package store over the given feeds, with its cache in <paramref name="cache"/>.</summary>
        public static ProductPackageStore Create(string cache, PackageOptions options, params IProductFeed[] feeds)
        {
            return Create(cache, options, new[] { "en" }, feeds);
        }

        public static ProductPackageStore Create(string cache, PackageOptions options, IReadOnlyList<string> languages, params IProductFeed[] feeds)
        {
            return new ProductPackageStore(feeds, Options.Create(options ?? new PackageOptions()), Paths(cache), new ProductLanguages(languages),
                NullLogger<ProductPackageStore>.Instance);
        }

        public static CachePaths Paths(string cache)
        {
            return new CachePaths(Options.Create(new ScriptCombinerOptions { CachePath = cache }));
        }

        /// <summary>
        /// The app project's folder (descriptions.xml), found above the test's output folder or, when the output is
        /// elsewhere (dotnet test --artifacts-path), above this source file.
        /// </summary>
        public static string AppContentRoot([System.Runtime.CompilerServices.CallerFilePath] string sourceFile = null)
        {
            foreach (string start in new[] { AppContext.BaseDirectory, System.IO.Path.GetDirectoryName(sourceFile ?? "") })
            {
                for (string directory = start; !string.IsNullOrEmpty(directory); directory = System.IO.Path.GetDirectoryName(directory))
                {
                    string candidate = System.IO.Path.Combine(directory, "ScriptCombiner", "descriptions.xml");
                    if (File.Exists(candidate))
                        return System.IO.Path.GetDirectoryName(candidate);
                }
            }
            throw new InvalidOperationException("The app's folder (ScriptCombiner/descriptions.xml) was not found above " + AppContext.BaseDirectory);
        }
    }
}
