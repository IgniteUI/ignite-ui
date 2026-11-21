using System.Collections.Generic;
using Infragistics.ScriptCombiner.Application.Combining;
using Infragistics.ScriptCombiner.Application.Packages;

namespace Infragistics.ScriptCombiner.Models
{
    /// <summary>A version in the version list.</summary>
    public sealed class VersionOption
    {
        public string Version { get; init; }
        public string Description { get; init; }
    }

    /// <summary>What the page shows.</summary>
    public sealed class ScriptCombinerViewModel
    {
        /// <summary>The flavor the user gets, decided on the server: licensed when eligible, trial otherwise.</summary>
        public ProductFlavor Flavor { get; init; }

        public bool IsTrial => Flavor == ProductFlavor.Trial;
        public IReadOnlyList<VersionOption> Versions { get; init; }
        public string Version { get; init; }
        public Catalog Catalog { get; init; }
        public string Theme { get; init; }
        public string Locale { get; init; }

        /// <summary>The loader indexes of the widgets to show checked.</summary>
        public ISet<int> Checked { get; init; }

        /// <summary>The selection as the page posts it, to post again unchanged.</summary>
        public string UserValue { get; init; }
    }
}
