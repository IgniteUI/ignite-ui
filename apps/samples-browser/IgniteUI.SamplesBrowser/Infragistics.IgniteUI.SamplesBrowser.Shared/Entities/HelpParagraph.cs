using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class HelpParagraph : IHelpElement, IHasContent
    {
        public string Content { get; set; }
    }
}