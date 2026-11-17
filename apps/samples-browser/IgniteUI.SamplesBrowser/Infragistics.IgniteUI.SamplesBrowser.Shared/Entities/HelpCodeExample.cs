using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;


namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class HelpCodeExample : IHelpElement
    {
        public string Description;
        public SampleViewModel SampleViewModel { get; set; }

    }
}