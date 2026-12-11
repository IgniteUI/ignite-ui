using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;

namespace Infragistics.ThemeExporter.Tests.Fixtures
{
    /// <summary>
    /// A style sheet as the declarations that apply to each selector: (media context, selector, property) → value, the last
    /// declaration winning. Two style sheets with the same effective declarations style a page the same way, whatever
    /// rules the minifier merged or split. The product's shipped themes are built with a different minifier than dotless,
    /// so the tests compare these, and the colors in each value, rather than the text.
    /// </summary>
    public sealed class EffectiveCss
    {
        private static readonly Regex Comment = new Regex(@"/\*.*?\*/", RegexOptions.Singleline);
        private static readonly Regex Color = new Regex(@"#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(transparent|black|white)\b", RegexOptions.IgnoreCase);

        private EffectiveCss()
        {
        }

        public Dictionary<(string Context, string Selector, string Property), string> Declarations { get; } = new Dictionary<(string, string, string), string>();

        // When each declaration was last set, so that a shorthand can override the longhands set before it.
        private readonly Dictionary<(string, string, string), int> _order = new Dictionary<(string, string, string), int>();
        private int _sequence;

        private void Set((string, string, string) key, string value)
        {
            Declarations[key] = value;
            _order[key] = ++_sequence;
        }

        public static EffectiveCss Parse(string css)
        {
            var result = new EffectiveCss();
            result.Walk(Comment.Replace(css, ""), "");
            return result;
        }

        /// <summary>The colors of a value, normalized: lower-case six-digit hex, rgb() as hex, transparent for any zero alpha.</summary>
        public static SortedSet<string> Colors(string value)
        {
            var colors = new SortedSet<string>(StringComparer.Ordinal);
            foreach (Match match in Color.Matches(value))
                colors.Add(NormalizeColor(match.Value));
            return colors;
        }

        /// <summary>
        /// The colors each selector uses per property family (background, border, color, …): the shorthands and their
        /// longhands together, without transparent, which a shorthand leaves unset anyway. Comparing these sees through
        /// "background: #fff" against "background: none; background-color: #fff".
        /// </summary>
        public Dictionary<(string Context, string Selector, string Family), SortedSet<string>> ColorsByFamily()
        {
            var result = new Dictionary<(string, string, string), SortedSet<string>>();
            foreach (KeyValuePair<(string Context, string Selector, string Property), string> declaration in Declarations)
            {
                string family = declaration.Key.Property.Split('-')[0];
                var key = (declaration.Key.Context, declaration.Key.Selector, family);
                // A longhand that its shorthand, set later, overrides: "border-color: x; border: 1px solid y" is y.
                var shorthand = (declaration.Key.Context, declaration.Key.Selector, family);
                if (declaration.Key.Property != family && _order.TryGetValue(shorthand, out int shorthandOrder) && shorthandOrder > _order[declaration.Key])
                {
                    if (!result.ContainsKey(key))
                        result[key] = new SortedSet<string>(StringComparer.Ordinal);
                    continue;
                }
                if (!result.TryGetValue(key, out SortedSet<string> colors))
                    result[key] = colors = new SortedSet<string>(StringComparer.Ordinal);
                colors.UnionWith(Colors(declaration.Value).Where(c => c != "transparent"));
            }
            return result;
        }

        private static string NormalizeColor(string color)
        {
            string c = color.ToLowerInvariant().Replace(" ", "");
            if (c == "transparent")
                return c;
            if (c == "black")
                return "#000000";
            if (c == "white")
                return "#ffffff";
            if (c.StartsWith("#", StringComparison.Ordinal))
                return c.Length == 4 ? "#" + string.Concat(c.Skip(1).Select(ch => new string(ch, 2))) : c;
            string[] parts = c.Substring(c.IndexOf('(') + 1).TrimEnd(')').Split(',');
            double alpha = 1;
            bool hasAlpha = parts.Length == 4 && double.TryParse(parts[3], System.Globalization.NumberStyles.Float, System.Globalization.CultureInfo.InvariantCulture, out alpha);
            if (hasAlpha && alpha == 0)
                return "transparent";
            if (parts.Length >= 3 && parts.Take(3).All(p => int.TryParse(p, out _)))
            {
                string hex = "#" + string.Concat(parts.Take(3).Select(p => int.Parse(p).ToString("x2")));
                return parts.Length == 4 ? hex + "/" + alpha.ToString("R", System.Globalization.CultureInfo.InvariantCulture) : hex;
            }
            return c;
        }

        private void Walk(string text, string context)
        {
            int i = 0;
            while (i < text.Length)
            {
                int open = text.IndexOf('{', i);
                if (open < 0)
                    return;
                int depth = 1, j = open + 1;
                while (j < text.Length && depth > 0)
                {
                    if (text[j] == '{')
                        depth++;
                    else if (text[j] == '}')
                        depth--;
                    j++;
                }
                string prelude = Regex.Replace(text.Substring(i, open - i), @"\s+", " ").Trim();
                string body = text.Substring(open + 1, Math.Max(0, j - open - 2));
                i = j;

                if (prelude.StartsWith("@media", StringComparison.OrdinalIgnoreCase) || prelude.StartsWith("@supports", StringComparison.OrdinalIgnoreCase))
                {
                    Walk(body, context + prelude.ToLowerInvariant() + ";");
                }
                else if (prelude.StartsWith("@", StringComparison.Ordinal))
                {
                    // @font-face, @keyframes: kept whole. Vendor-prefixed keyframes are left out: the product's build adds them.
                    if (!Regex.IsMatch(prelude, @"^@-(webkit|moz|o|ms)-", RegexOptions.IgnoreCase))
                        Set((context, prelude.ToLowerInvariant(), ""), NormalizeValue(body));
                }
                else
                {
                    foreach (string selector in SplitTop(prelude, ','))
                    {
                        string normalized = NormalizeSelector(selector);
                        foreach (string declaration in SplitTop(body, ';'))
                        {
                            int colon = declaration.IndexOf(':');
                            if (colon <= 0)
                                continue;
                            Set((context, normalized, declaration.Substring(0, colon).Trim().ToLowerInvariant()), NormalizeValue(declaration.Substring(colon + 1)));
                        }
                    }
                }
            }
        }

        private static string NormalizeSelector(string selector)
        {
            string s = Regex.Replace(selector.Trim(), @"\s*([>+~])\s*", "$1");
            s = Regex.Replace(s, @"\[([\w-]+)=['""]([^'""\]]*)['""]\]", "[$1=$2]");
            return s.ToLowerInvariant();
        }

        private static string NormalizeValue(string value)
        {
            string v = Regex.Replace(value.Trim(), @"\s+", " ");
            v = Regex.Replace(v, @"\s*([,()/])\s*", "$1");
            return v.ToLowerInvariant();
        }

        private static IEnumerable<string> SplitTop(string text, char separator)
        {
            var part = new StringBuilder();
            int depth = 0;
            char quote = '\0';
            foreach (char c in text)
            {
                if (quote != '\0')
                {
                    part.Append(c);
                    if (c == quote)
                        quote = '\0';
                    continue;
                }
                if (c == '"' || c == '\'')
                    quote = c;
                else if (c == '(' || c == '[')
                    depth++;
                else if (c == ')' || c == ']')
                    depth--;
                if (c == separator && depth == 0)
                {
                    if (part.ToString().Trim().Length > 0)
                        yield return part.ToString().Trim();
                    part.Clear();
                }
                else
                {
                    part.Append(c);
                }
            }
            if (part.ToString().Trim().Length > 0)
                yield return part.ToString().Trim();
        }
    }
}
