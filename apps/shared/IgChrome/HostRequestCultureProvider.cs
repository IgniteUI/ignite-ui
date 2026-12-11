using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Localization;

namespace Infragistics.IgniteUI.IgChrome
{
    /// <summary>
    /// Local testing of the igniteui.com apps, which are one deployment per language: picks the culture of a request from
    /// its host name. "Localization:Hosts" maps host names to cultures ({ "ja.localhost": "ja" }); other hosts get the
    /// deployment's Localization:Culture.
    /// </summary>
    public sealed class HostRequestCultureProvider : RequestCultureProvider
    {
        private readonly Dictionary<string, string> _cultureByHost;

        public HostRequestCultureProvider(IDictionary<string, string> cultureByHost)
        {
            _cultureByHost = new Dictionary<string, string>(cultureByHost, StringComparer.OrdinalIgnoreCase);
        }

        public override Task<ProviderCultureResult> DetermineProviderCultureResult(HttpContext httpContext)
        {
            if (_cultureByHost.TryGetValue(httpContext.Request.Host.Host, out string culture))
                return Task.FromResult(new ProviderCultureResult(culture));
            return NullProviderCultureResult;
        }
    }
}
