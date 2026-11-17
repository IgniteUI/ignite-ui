using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class HelpHtmlContent : IHelpElement, IHasContent
    {
        public string Content { get; set; }
    }
}