using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class HelpCodeSnippet : IHelpElement, IHasContent
    {
        public string Content { get; set; }
    }
}
