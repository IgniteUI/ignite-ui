using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface IHasCode
    {
        SampleCode Code { get; }
        void LoadSampleCode(SampleSourceCodeRepository builder);
    }
}