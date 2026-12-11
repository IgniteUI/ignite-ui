namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    /// <summary>
    /// A sample as the fields of jsFiddle's "Display a fiddle from POST" API
    /// (https://docs.jsfiddle.net/api/display-a-fiddle-from-post): the code viewer's "Show in jsFiddle" posts them to
    /// <see cref="Endpoint"/>, which opens the sample in a new, unsaved fiddle. Built on request by
    /// SampleSourceCodeRepository.GetJsFiddleCode; nothing is stored or published.
    /// </summary>
    public class JsFiddleCode
    {
        /// <summary>jsFiddle's endpoint for a fiddle with no framework added: the sample loads its own jQuery.</summary>
        public const string Endpoint = "https://jsfiddle.net/api/post/library/pure/";

        public string Title { get; set; }
        public string Description { get; set; }

        /// <summary>The head's style sheets and scripts as tags, then the body's markup and templates.</summary>
        public string Html { get; set; }

        /// <summary>The sample's style blocks.</summary>
        public string Css { get; set; }

        /// <summary>The sample's inline scripts, as they are in the sample.</summary>
        public string JavaScript { get; set; }

        /// <summary>"b": the script goes at the bottom of the body, unwrapped, where the sample has it.</summary>
        public string Wrap { get; set; } = "b";

        public string Dtd { get; set; } = "html 5";
    }
}
