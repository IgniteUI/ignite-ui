using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using System.Collections.Generic;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface IHasSamples
    {
        IEnumerable<string> SamplePathIDs { get; }
        IEnumerable<Sample> Samples { get; }
        bool IsSamplesLoaded { get; }
        bool HasSamples { get; }

        void AddSampleUrlPath(string sampleUrlPath);
        void LoadSamples(SampleRepository repository, bool excludeAspNetMvc);
    }
}
