using System;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Claims;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Application;
using Infragistics.ScriptCombiner.Application.Accounts;
using Infragistics.ScriptCombiner.Tests.Fixtures;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ScriptCombiner.Tests.UnitTests
{
    /// <summary>
    /// Who gets the licensed builds: a signed-in user the account API lists as a User of an Ignite UI product (numbers 40,
    /// B1, B2, B3). Anything that goes wrong gives the trial build.
    /// </summary>
    [TestClass]
    public class EligibilityTests
    {
        private static readonly string[] Prefixes = { "40", "B1", "B2", "B3" };

        private static bool IsEligible(string json)
        {
            using JsonDocument document = JsonDocument.Parse(json);
            return AccountApiEligibilityService.IsEligible(document.RootElement, Prefixes);
        }

        [TestMethod]
        public void IgniteUIProductsWithTheUserRole()
        {
            Assert.IsTrue(IsEligible("[{\"product\":{\"number\":\"40-0001\"},\"userRoles\":[\"User\"]}]"));
            Assert.IsTrue(IsEligible("[{\"product\":{\"number\":\"X1\"},\"userRoles\":[\"User\"]},{\"Product\":{\"Number\":\"B2-77\"},\"UserRoles\":[\"Owner\",\"User\"]}]"), "names in any case");
            Assert.IsFalse(IsEligible("[{\"product\":{\"number\":\"40-0001\"},\"userRoles\":[\"Owner\"]}]"), "not a user of it");
            Assert.IsFalse(IsEligible("[{\"product\":{\"number\":\"41-0001\"},\"userRoles\":[\"User\"]}]"), "another product");
            Assert.IsFalse(IsEligible("[{\"product\":{\"number\":\"4\"},\"userRoles\":[\"User\"]}]"));
            Assert.IsFalse(IsEligible("[{\"userRoles\":[\"User\"]}]"));
            Assert.IsFalse(IsEligible("{\"product\":{\"number\":\"40\"},\"userRoles\":[\"User\"]}"), "not a list");
            Assert.IsFalse(IsEligible("[]"));
        }

        private sealed class Api
        {
            public int TokenRequests;
            public int ProductRequests;
            public bool Fails;
            public string Products = "[{\"product\":{\"number\":\"B1-1\"},\"userRoles\":[\"User\"]}]";

            public HttpResponseMessage Answer(HttpRequestMessage request)
            {
                if (Fails)
                    return new HttpResponseMessage(HttpStatusCode.InternalServerError);
                if (request.RequestUri.AbsoluteUri == "https://iam.test/connect/token")
                {
                    Interlocked.Increment(ref TokenRequests);
                    string form = request.Content.ReadAsStringAsync().GetAwaiter().GetResult();
                    StringAssert.Contains(form, "grant_type=client_credentials");
                    StringAssert.Contains(form, "client_secret=api-secret");
                    StringAssert.Contains(form, "scope=isapi.licensing_readonly");
                    return FakeHttpHandler.Json("{\"access_token\":\"the-token\",\"expires_in\":3600}");
                }
                if (request.RequestUri.AbsolutePath.StartsWith("/api/v1/UserAccounts/", StringComparison.Ordinal))
                {
                    Interlocked.Increment(ref ProductRequests);
                    Assert.AreEqual("Bearer the-token", request.Headers.Authorization.ToString());
                    Assert.AreEqual("/api/v1/UserAccounts/user%2F1/EligibleProducts", request.RequestUri.AbsolutePath);
                    Assert.AreEqual("?excludeExpired=true", request.RequestUri.Query);
                    return FakeHttpHandler.Json(Products);
                }
                return null;
            }
        }

        private static AccountApiEligibilityService Service(Api api, AccountApiOptions options = null)
        {
            options ??= new AccountApiOptions
            {
                BaseAddress = "https://accounts.test",
                TokenEndpoint = "https://iam.test/connect/token",
                ClientId = "client",
                ClientSecret = "api-secret",
            };
            return new AccountApiEligibilityService(new FakeHttpClientFactory(new FakeHttpHandler(api.Answer)), Options.Create(options),
                new MemoryCache(new MemoryCacheOptions()), NullLogger<AccountApiEligibilityService>.Instance);
        }

        private static ClaimsPrincipal User(string subject)
        {
            return new ClaimsPrincipal(new ClaimsIdentity(subject == null ? Array.Empty<Claim>() : new[] { new Claim("sub", subject) }, "Test"));
        }

        [TestMethod]
        public async Task AsksTheAccountApiOncePerUser()
        {
            var api = new Api();
            AccountApiEligibilityService service = Service(api);

            Assert.IsTrue(await service.IsEligibleAsync(User("user/1"), CancellationToken.None));
            Assert.IsTrue(await service.IsEligibleAsync(User("user/1"), CancellationToken.None));

            Assert.AreEqual(1, api.TokenRequests);
            Assert.AreEqual(1, api.ProductRequests, "the answer is remembered");
        }

        [TestMethod]
        public async Task EverythingElseGivesTheTrial()
        {
            Assert.IsFalse(await Service(new Api()).IsEligibleAsync(User(null), CancellationToken.None), "no subject");
            Assert.IsFalse(await Service(new Api { Fails = true }).IsEligibleAsync(User("user/1"), CancellationToken.None), "the API fails");
            Assert.IsFalse(await Service(new Api { Products = "[]" }).IsEligibleAsync(User("user/1"), CancellationToken.None), "no product");

            var api = new Api();
            Assert.IsFalse(await Service(api, new AccountApiOptions()).IsEligibleAsync(User("user/1"), CancellationToken.None), "not configured");
            Assert.AreEqual(0, api.TokenRequests + api.ProductRequests);
        }
    }
}
