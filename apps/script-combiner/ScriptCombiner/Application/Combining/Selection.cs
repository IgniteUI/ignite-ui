using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

namespace Infragistics.ScriptCombiner.Application.Combining
{
    /// <summary>
    /// What the page posts in UserValue: ",#,#,…,theme:locale:t|r:0:version" — the loader indexes of the checked
    /// widgets, then the theme, the locale, the flavor the page shows, the old AMD flag and the version. The page adds
    /// ":vchange" when the version select changed. The flavor field is kept for the format's sake and ignored: the server
    /// decides the flavor.
    /// </summary>
    public sealed class Selection
    {
        public IReadOnlyList<int> WidgetIndexes { get; init; } = Array.Empty<int>();
        public string Theme { get; init; }
        public string Locale { get; init; }
        public string Version { get; init; }

        /// <summary>True when the page posted because the version changed: it wants the page again, not a download.</summary>
        public bool VersionChanged { get; init; }

        /// <summary>Parses UserValue. Missing or malformed fields come back empty; nothing here throws.</summary>
        public static Selection Parse(string userValue)
        {
            if (string.IsNullOrEmpty(userValue))
                return new Selection();

            bool versionChanged = userValue.EndsWith(":vchange", StringComparison.Ordinal);
            if (versionChanged)
                userValue = userValue.Substring(0, userValue.Length - ":vchange".Length);

            int lastComma = userValue.LastIndexOf(',');
            string[] fields = userValue.Substring(lastComma + 1).Split(':');
            var indexes = new SortedSet<int>();
            if (lastComma > 0)
            {
                foreach (string part in userValue.Substring(0, lastComma).Split(',', StringSplitOptions.RemoveEmptyEntries))
                {
                    if (int.TryParse(part, NumberStyles.None, CultureInfo.InvariantCulture, out int index) && index < 10000)
                        indexes.Add(index);
                }
            }

            return new Selection
            {
                WidgetIndexes = indexes.ToList(),
                Theme = fields.Length > 0 ? fields[0] : null,
                Locale = fields.Length > 1 ? fields[1] : null,
                Version = fields.Length > 4 ? fields[4] : null,
                VersionChanged = versionChanged,
            };
        }
    }

    /// <summary>The themes and locales a download can have.</summary>
    public static class Choices
    {
        public const string DefaultTheme = "infragistics";

        /// <summary>The product locales, with their names in the locale list.</summary>
        public static readonly IReadOnlyList<KeyValuePair<string, string>> Locales = new[]
        {
            new KeyValuePair<string, string>("en", "English"),
            new KeyValuePair<string, string>("de", "German"),
            new KeyValuePair<string, string>("es", "Spanish"),
            new KeyValuePair<string, string>("fr", "French"),
            new KeyValuePair<string, string>("ja", "Japanese"),
            new KeyValuePair<string, string>("bg", "Bulgarian"),
            new KeyValuePair<string, string>("ru", "Russian"),
        };

        /// <summary>
        /// The themes and the folder under css/themes each one copies (the layout of 17.2 and later; every offered version
        /// is 18.1 or later). "none" copies no theme.
        /// </summary>
        public static readonly IReadOnlyList<KeyValuePair<string, string>> Themes = new[]
        {
            new KeyValuePair<string, string>("infragistics", "infragistics"),
            new KeyValuePair<string, string>("infragistics2012", "infragistics2012"),
            new KeyValuePair<string, string>("ios", "ios"),
            new KeyValuePair<string, string>("metro", "metro"),
            new KeyValuePair<string, string>("bootstrap3", "bootstrap3/default"),
            new KeyValuePair<string, string>("bootstrap4", "bootstrap4/default"),
            new KeyValuePair<string, string>("flatly", "bootstrap3/flatly"),
            new KeyValuePair<string, string>("superhero", "bootstrap3/superhero"),
            new KeyValuePair<string, string>("yeti", "bootstrap3/yeti"),
            new KeyValuePair<string, string>("none", null),
        };

        /// <summary>A known theme, or the default one.</summary>
        public static string Theme(string requested)
        {
            return Themes.Any(t => t.Key == requested) ? requested : DefaultTheme;
        }

        /// <summary>The css/themes folder of a theme, null for "none".</summary>
        public static string ThemeFolder(string theme)
        {
            return Themes.FirstOrDefault(t => t.Key == theme).Value;
        }

        /// <summary>A known locale, or <paramref name="fallback"/>.</summary>
        public static string Locale(string requested, string fallback)
        {
            return Locales.Any(l => l.Key == requested) ? requested : fallback;
        }
    }
}
