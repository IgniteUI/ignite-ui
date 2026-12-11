using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Security.Claims;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace Infragistics.ScriptCombiner.Application.Accounts
{
    /// <summary>Whether a signed-in user may download the licensed builds.</summary>
    public interface IEligibilityService
    {
        Task<bool> IsEligibleAsync(ClaimsPrincipal user, CancellationToken cancellationToken);
    }

    /// <summary>
    /// Asks the account API which products the user may use, as the MVC 5 app did:
    /// GET {BaseAddress}/api/v1/UserAccounts/{sub}/EligibleProducts?excludeExpired=true, with a client-credentials token
    /// of the API client. A product with the role "User" whose number starts with one of
    /// AccountApi:EligibleProductPrefixes unlocks the licensed builds, every version.
    ///
    /// The token is reused until shortly before it expires, and each user's answer is remembered for
    /// AccountApi:EligibilityCacheDuration. When the API cannot be reached the user gets the trial build (the MVC 5 app
    /// failed the page).
    /// </summary>
    public sealed class AccountApiEligibilityService : IEligibilityService
    {
        public const string HttpClientName = "account-api";

        private readonly IHttpClientFactory _httpClients;
        private readonly AccountApiOptions _options;
        private readonly IMemoryCache _cache;
        private readonly ILogger<AccountApiEligibilityService> _logger;
        private readonly SemaphoreSlim _tokenLock = new SemaphoreSlim(1, 1);
        private string _token;
        private DateTimeOffset _tokenExpires;

        public AccountApiEligibilityService(IHttpClientFactory httpClients, IOptions<AccountApiOptions> options, IMemoryCache cache,
            ILogger<AccountApiEligibilityService> logger)
        {
            _httpClients = httpClients;
            _options = options.Value;
            _cache = cache;
            _logger = logger;
        }

        public async Task<bool> IsEligibleAsync(ClaimsPrincipal user, CancellationToken cancellationToken)
        {
            string subject = user?.FindFirst("sub")?.Value ?? user?.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(subject))
                return false;
            if (string.IsNullOrEmpty(_options.BaseAddress) || string.IsNullOrEmpty(_options.TokenEndpoint) || string.IsNullOrEmpty(_options.ClientSecret))
            {
                _logger.LogWarning("The account API is not configured (AccountApi): every user gets the trial build.");
                return false;
            }

            string key = "eligible:" + subject;
            if (_cache.TryGetValue(key, out bool eligible))
                return eligible;

            try
            {
                eligible = await QueryAsync(subject, cancellationToken);
                _cache.Set(key, eligible, _options.EligibilityCacheDuration);
                return eligible;
            }
            catch (Exception e) when (e is not OperationCanceledException)
            {
                _logger.LogError(e, "Could not ask the account API about a user; they get the trial build.");
                return false;
            }
        }

        private async Task<bool> QueryAsync(string subject, CancellationToken cancellationToken)
        {
            string token = await GetTokenAsync(cancellationToken);
            Uri baseAddress = new Uri(_options.BaseAddress.EndsWith("/", StringComparison.Ordinal) ? _options.BaseAddress : _options.BaseAddress + "/");
            var request = new HttpRequestMessage(HttpMethod.Get,
                new Uri(baseAddress, $"api/v1/UserAccounts/{Uri.EscapeDataString(subject)}/EligibleProducts?excludeExpired=true"));
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
            using HttpResponseMessage response = await _httpClients.CreateClient(HttpClientName).SendAsync(request, cancellationToken);
            response.EnsureSuccessStatusCode();
            using JsonDocument products = await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync(cancellationToken), cancellationToken: cancellationToken);
            return IsEligible(products.RootElement, _options.EligibleProductPrefixes);
        }

        /// <summary>Whether the API's list of eligible products contains one that unlocks the licensed builds.</summary>
        internal static bool IsEligible(JsonElement products, IEnumerable<string> prefixes)
        {
            if (products.ValueKind != JsonValueKind.Array)
                return false;
            foreach (JsonElement product in products.EnumerateArray())
            {
                bool user = Property(product, "userRoles") is { ValueKind: JsonValueKind.Array } roles &&
                    roles.EnumerateArray().Any(r => r.ValueKind == JsonValueKind.String && r.GetString() == "User");
                string number = Property(product, "product") is { ValueKind: JsonValueKind.Object } p && Property(p, "number") is { ValueKind: JsonValueKind.String } n
                    ? n.GetString() : null;
                if (user && number != null && number.Length >= 2 && prefixes.Contains(number.Substring(0, 2), StringComparer.Ordinal))
                    return true;
            }
            return false;
        }

        // The API's JSON names are matched case-insensitively, as Newtonsoft.Json did for the MVC 5 app.
        private static JsonElement? Property(JsonElement element, string name)
        {
            foreach (JsonProperty property in element.EnumerateObject())
            {
                if (string.Equals(property.Name, name, StringComparison.OrdinalIgnoreCase))
                    return property.Value;
            }
            return null;
        }

        private async Task<string> GetTokenAsync(CancellationToken cancellationToken)
        {
            if (_token != null && DateTimeOffset.UtcNow < _tokenExpires)
                return _token;
            await _tokenLock.WaitAsync(cancellationToken);
            try
            {
                if (_token != null && DateTimeOffset.UtcNow < _tokenExpires)
                    return _token;
                var form = new FormUrlEncodedContent(new Dictionary<string, string>
                {
                    ["grant_type"] = "client_credentials",
                    ["client_id"] = _options.ClientId,
                    ["client_secret"] = _options.ClientSecret,
                    ["scope"] = _options.Scope,
                });
                using HttpResponseMessage response = await _httpClients.CreateClient(HttpClientName).PostAsync(_options.TokenEndpoint, form, cancellationToken);
                response.EnsureSuccessStatusCode();
                using JsonDocument body = await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync(cancellationToken), cancellationToken: cancellationToken);
                _token = body.RootElement.GetProperty("access_token").GetString();
                int lifetime = body.RootElement.TryGetProperty("expires_in", out JsonElement expires) && expires.TryGetInt32(out int seconds) ? seconds : 300;
                _tokenExpires = DateTimeOffset.UtcNow.AddSeconds(Math.Max(30, lifetime - 60));
                return _token;
            }
            finally
            {
                _tokenLock.Release();
            }
        }
    }
}
