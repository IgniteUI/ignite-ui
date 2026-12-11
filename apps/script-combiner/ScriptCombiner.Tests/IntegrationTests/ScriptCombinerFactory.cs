using System;
using System.Diagnostics;
using System.Net;
using System.Net.Http;
using System.Security.Claims;
using System.Text.Encodings.Web;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Application.Accounts;
using Infragistics.ScriptCombiner.Application.Products;
using Infragistics.ScriptCombiner.Tests.Fixtures;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace Infragistics.ScriptCombiner.Tests.IntegrationTests
{
    /// <summary>
    /// The app in memory, with the synthetic product on fake feeds and a test sign-in: the header "X-Test-User" signs a
    /// user in (its value is the "sub" claim); without it the user is anonymous and challenged with 401. The account API
    /// is replaced: only the user "licensed-user" is eligible. Serves English, and Japanese on the host ja.localhost.
    ///
    /// Trial versions: 24.2.20, 25.1.2, 25.1.3 (offered: 25.1.3, the newest). Licensed versions: 24.2.21, 25.1.4.
    /// </summary>
    public sealed class ScriptCombinerFactory : WebApplicationFactory<Program>
    {
        public const string UserHeader = "X-Test-User";
        public const string LicensedUser = "licensed-user";
        public const string TrialUser = "trial-user";

        private readonly TemporaryFolder _cache = new TemporaryFolder();

        public FixtureFeed TrialFeed { get; } = new FixtureFeed(ProductFlavor.Trial, "24.2.20", "25.1.2", "25.1.3");
        public FixtureFeed LicensedFeed { get; } = new FixtureFeed(ProductFlavor.Licensed, "24.2.21", "25.1.4");

        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.UseEnvironment("Testing");
            builder.UseSetting("ScriptCombiner:CachePath", _cache.Path);
            builder.UseSetting("Localization:Hosts:ja.localhost", "ja");
            // The sign-in is configured, so the app sets up authentication; the test scheme below replaces the identity server.
            builder.UseSetting("Authentication:Authority", "https://identity.invalid");
            builder.UseSetting("Authentication:ClientId", "tests");
            // The page's scripts and styles from the samples browser's files in the repository, as in local runs.
            builder.UseSetting("ScriptCombiner:SamplesBrowserAssets", "../../samples-browser/IgniteUI.SamplesBrowser/IgniteUI.SamplesBrowser");
            builder.UseSetting("ScriptCombiner:SamplesBrowserRoot", "~/_samples-browser");
            builder.UseSetting("ScriptCombiner:Cultures:ja:SamplesBrowserRoot", "~/_samples-browser");
            builder.ConfigureLogging(logging => logging.SetMinimumLevel(LogLevel.Warning));
            builder.ConfigureTestServices(services =>
            {
                services.RemoveAll<IProductFeed>();
                services.AddSingleton<IProductFeed>(TrialFeed);
                services.AddSingleton<IProductFeed>(LicensedFeed);
                services.RemoveAll<IEligibilityService>();
                services.AddSingleton<IEligibilityService, FakeEligibility>();
                services.AddAuthentication(options =>
                    {
                        options.DefaultScheme = TestAuthentication.Name;
                        options.DefaultChallengeScheme = TestAuthentication.Name;
                    })
                    .AddScheme<AuthenticationSchemeOptions, TestAuthentication>(TestAuthentication.Name, _ => { });
            });
        }

        /// <summary>A client for a user (null: anonymous), on the English site or, with <paramref name="japanese"/>, the Japanese one.</summary>
        public HttpClient Client(string user, bool japanese = false)
        {
            HttpClient client = CreateClient(new WebApplicationFactoryClientOptions
            {
                BaseAddress = new Uri(japanese ? "http://ja.localhost/" : "http://localhost/"),
                AllowAutoRedirect = false,
            });
            if (user != null)
                client.DefaultRequestHeaders.Add(UserHeader, user);
            return client;
        }

        /// <summary>Waits until /healthz says the packages are fetched.</summary>
        public async Task WaitUntilReadyAsync()
        {
            using HttpClient client = Client(null);
            var watch = Stopwatch.StartNew();
            while (true)
            {
                HttpResponseMessage response = await client.GetAsync("/healthz");
                if (response.StatusCode == HttpStatusCode.OK)
                    return;
                if (watch.Elapsed > TimeSpan.FromSeconds(60))
                    throw new TimeoutException("/healthz did not become healthy: " + response.StatusCode);
                await Task.Delay(50);
            }
        }

        protected override void Dispose(bool disposing)
        {
            base.Dispose(disposing);
            if (disposing)
                _cache.Dispose();
        }

        private sealed class FakeEligibility : IEligibilityService
        {
            public Task<bool> IsEligibleAsync(ClaimsPrincipal user, CancellationToken cancellationToken)
            {
                return Task.FromResult(user?.FindFirst("sub")?.Value == LicensedUser);
            }
        }

        private sealed class TestAuthentication : AuthenticationHandler<AuthenticationSchemeOptions>
        {
            public const string Name = "Test";

            public TestAuthentication(IOptionsMonitor<AuthenticationSchemeOptions> options, ILoggerFactory logger, UrlEncoder encoder)
                : base(options, logger, encoder)
            {
            }

            protected override Task<AuthenticateResult> HandleAuthenticateAsync()
            {
                string user = Request.Headers[UserHeader];
                if (string.IsNullOrEmpty(user))
                    return Task.FromResult(AuthenticateResult.NoResult());
                var identity = new ClaimsIdentity(new[] { new Claim("sub", user), new Claim("preferred_username", user) }, Name, "preferred_username", null);
                return Task.FromResult(AuthenticateResult.Success(new AuthenticationTicket(new ClaimsPrincipal(identity), Name)));
            }
        }
    }
}
