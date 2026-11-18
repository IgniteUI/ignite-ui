using System;
using System.Text.RegularExpressions;

namespace IgniteUI.SamplesBrowser.Application.IgChrome
{
    /// <summary>
    /// The parts of an ig-chrome fragment: the marketing site's exported header and footer.
    /// </summary>
    public sealed class IgChromeFragment
    {
        public string Contract { get; init; }
        public string Build { get; init; }
        /// <summary>The links to the chrome's CSS, JS and fonts, for &lt;head&gt;.</summary>
        public string Head { get; init; }
        /// <summary>The site header, for the top of &lt;body&gt;.</summary>
        public string Header { get; init; }
        /// <summary>The site footer, for the end of &lt;body&gt;.</summary>
        public string Footer { get; init; }
    }

    /// <summary>
    /// The ig-chrome contract (v1): the shape of the header/footer fragment the marketing site
    /// (Marketing-Infragistics) publishes at /assets/chrome/fragment.html.
    ///
    /// A port of igniteui-astro-components' src/chrome/contract.mjs, which igniteui-documentation and api-docs
    /// validate their snapshots with (tripwire's NavCache.Parse() applies the same checks). Keep the three in step:
    /// a fragment one consumer accepts, every consumer accepts. scripts/chrome-sync.mjs applies the same checks
    /// when it writes a snapshot.
    /// </summary>
    public static class IgChromeContract
    {
        /// <summary>The fragment shape this code understands.</summary>
        public const string Contract = "v1";

        /// <summary>
        /// Placeholder the snapshot uses for "where this site serves the chrome assets"; replaced with
        /// {PathBase}/_ig-chrome/{build} when the chrome is rendered.
        /// </summary>
        public const string AssetToken = "%IG_CHROME_ASSETS%";

        private static readonly Regex Stamp = new Regex(@"<!--\s*ig-chrome\s+(v\d+)\s+build=([A-Za-z0-9]+)", RegexOptions.CultureInvariant);
        /// <summary>The site header itself: a &lt;header&gt; whose class list starts with "nv".</summary>
        private static readonly Regex SiteHeader = new Regex(@"<header\b[^>]*\sclass=""nv[\s""]", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
        private static readonly Regex Footer = new Regex(@"<footer\b", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

        /// <summary>Splits a fragment into its parts. Throws on anything that does not match the contract.</summary>
        public static IgChromeFragment Parse(string html)
        {
            string text = html ?? "";
            Match stamp = Stamp.Match(text);
            if (!stamp.Success)
                throw new FormatException("The fragment carries no ig-chrome version stamp.");
            if (stamp.Groups[1].Value != Contract)
                throw new FormatException(string.Format("The fragment is contract {0}; this code understands {1}.", stamp.Groups[1].Value, Contract));

            var fragment = new IgChromeFragment
            {
                Contract = stamp.Groups[1].Value,
                Build = stamp.Groups[2].Value,
                Head = Part(text, "head"),
                Header = Part(text, "header"),
                Footer = Part(text, "footer"),
            };

            if (!fragment.Head.Contains("chrome.css"))
                throw new FormatException("The fragment's head part does not load chrome.css.");
            if (!fragment.Head.Contains("chrome.js"))
                throw new FormatException("The fragment's head part does not load chrome.js.");
            if (!fragment.Header.Contains("data-ig-chrome=\"header\""))
                throw new FormatException("The fragment's header part has no [data-ig-chrome=\"header\"] root.");
            if (!SiteHeader.IsMatch(fragment.Header))
                throw new FormatException("The fragment's header part has no <header class=\"nv\"> element.");
            if (!Footer.IsMatch(fragment.Footer))
                throw new FormatException("The fragment's footer part has no <footer> element.");
            return fragment;
        }

        private static string Part(string html, string name)
        {
            string open = "<!-- ig-chrome:" + name + " -->";
            string close = "<!-- /ig-chrome:" + name + " -->";
            int start = html.IndexOf(open, StringComparison.Ordinal);
            int end = start < 0 ? -1 : html.IndexOf(close, start + open.Length, StringComparison.Ordinal);
            if (start < 0 || end < 0)
                throw new FormatException(string.Format("The fragment has no '{0}' part.", name));
            string body = html.Substring(start + open.Length, end - start - open.Length).Trim();
            if (body.Length == 0)
                throw new FormatException(string.Format("The fragment's '{0}' part is empty.", name));
            return body;
        }
    }
}
