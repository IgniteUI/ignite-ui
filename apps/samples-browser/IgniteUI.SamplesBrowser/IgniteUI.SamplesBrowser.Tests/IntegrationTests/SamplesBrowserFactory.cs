using System;
using System.Collections.Concurrent;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Logging;

namespace IgniteUI.SamplesBrowser.Tests.IntegrationTests
{
    /// <summary>
    /// The app in memory (TestServer), with its content root, metadata and Northwind data, in one language.
    /// Pages of ASP.NET samples are not tested this way: the app requests them from itself over HTTP (the /aspnet
    /// loopback), which needs a real server. A test of what only a real server checks (Kestrel refuses a write to
    /// an answer that has no body) calls UseKestrel(0) and StartServer() before it creates a client.
    /// </summary>
    public sealed class SamplesBrowserFactory : WebApplicationFactory<Program>
    {
        private readonly string _culture;

        public SamplesBrowserFactory(string culture = "en")
        {
            _culture = culture;
        }

        /// <summary>The errors the app has logged: a request can fail in the server after its answer has started.</summary>
        public ConcurrentQueue<string> Errors { get; } = new ConcurrentQueue<string>();

        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.UseSetting("Localization:Culture", _culture);
            builder.ConfigureLogging(logging => logging.AddProvider(new ErrorLog(Errors)));
        }

        private sealed class ErrorLog : ILoggerProvider, ILogger
        {
            private readonly ConcurrentQueue<string> _errors;

            public ErrorLog(ConcurrentQueue<string> errors)
            {
                _errors = errors;
            }

            public ILogger CreateLogger(string categoryName) => this;

            public IDisposable BeginScope<TState>(TState state) => null;

            public bool IsEnabled(LogLevel logLevel) => logLevel >= LogLevel.Error;

            public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception exception, Func<TState, Exception, string> formatter)
            {
                if (IsEnabled(logLevel))
                    _errors.Enqueue(formatter(state, exception) + (exception != null ? " " + exception.Message : ""));
            }

            public void Dispose()
            {
            }
        }
    }
}
