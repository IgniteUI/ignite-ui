using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
	public class HelpTabbedCodeSample: IHelpElement
	{
		public string CodeSnippet { get; set; }
		public SampleViewModel SampleViewModel { get; set; }
	}
}
