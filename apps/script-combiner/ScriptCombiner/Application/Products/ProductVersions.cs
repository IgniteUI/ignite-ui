using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.RegularExpressions;

namespace Infragistics.ScriptCombiner.Application.Products
{
    /// <summary>Which build a download is made from. The server decides it from the user's eligibility, never the request.</summary>
    public enum ProductFlavor
    {
        /// <summary>The licensed build, from @infragistics/ignite-ui-full on the licensed feed.</summary>
        Licensed,

        /// <summary>The trial build, with the licensing module and watermark, from the IgniteUI NuGet packages.</summary>
        Trial,
    }

    /// <summary>A released product version, such as 25.1.3: volume 25.1, patch 3.</summary>
    public sealed class ProductVersion : IComparable<ProductVersion>
    {
        // Released versions only: pre-releases (25.2.0-beta.1) and build metadata are not offered.
        private static readonly Regex Released = new Regex(@"^(\d{1,4})\.(\d{1,4})\.(\d{1,6})$", RegexOptions.CultureInvariant);

        private ProductVersion(string text, int major, int minor, int patch)
        {
            Text = text;
            Major = major;
            Minor = minor;
            Patch = patch;
        }

        /// <summary>The version as the feeds and the page write it: "25.1.3".</summary>
        public string Text { get; }
        public int Major { get; }
        public int Minor { get; }
        public int Patch { get; }

        /// <summary>The volume: "25.1".</summary>
        public string Volume
        {
            get { return Major.ToString(CultureInfo.InvariantCulture) + "." + Minor.ToString(CultureInfo.InvariantCulture); }
        }

        /// <summary>Parses a released version; anything else (a pre-release, a path, garbage) gives null.</summary>
        public static ProductVersion TryParse(string text)
        {
            Match match = Released.Match(text ?? "");
            if (!match.Success)
                return null;
            return new ProductVersion(text,
                int.Parse(match.Groups[1].Value, CultureInfo.InvariantCulture),
                int.Parse(match.Groups[2].Value, CultureInfo.InvariantCulture),
                int.Parse(match.Groups[3].Value, CultureInfo.InvariantCulture));
        }

        /// <summary>Parses a volume such as "18.1" into a version of patch 0, for comparisons.</summary>
        public static ProductVersion ParseVolume(string volume)
        {
            return TryParse((volume ?? "").Trim() + ".0") ?? throw new FormatException($"'{volume}' is not a volume such as 18.1.");
        }

        public int CompareTo(ProductVersion other)
        {
            if (other == null)
                return 1;
            int result = Major.CompareTo(other.Major);
            if (result == 0)
                result = Minor.CompareTo(other.Minor);
            return result == 0 ? Patch.CompareTo(other.Patch) : result;
        }

        /// <summary>
        /// The versions to offer: the latest patch of every volume from <paramref name="oldestVolume"/> on, newest first.
        /// Pre-releases and anything that is not a version are left out.
        /// </summary>
        public static IReadOnlyList<ProductVersion> LatestPatches(IEnumerable<string> versions, ProductVersion oldestVolume)
        {
            return versions
                .Select(TryParse)
                .Where(v => v != null && (v.Major > oldestVolume.Major || (v.Major == oldestVolume.Major && v.Minor >= oldestVolume.Minor)))
                .GroupBy(v => (v.Major, v.Minor))
                .Select(g => g.Max())
                .OrderByDescending(v => v)
                .ToList();
        }

        public override string ToString()
        {
            return Text;
        }
    }
}
