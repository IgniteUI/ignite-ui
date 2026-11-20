using System.Collections.Generic;

namespace IgniteUI.SamplesBrowser.Application.Model
{
	/// <summary>A search result.</summary>
	public class SampleSearchItem
	{
		/// <summary>HTML: the title with the matched words in &lt;em&gt;.</summary>
		public string Title { get; set; }

		/// <summary>The sample, "~/control/sample".</summary>
		public string Link { get; set; }

		/// <summary>HTML: part of the description with the matched words in &lt;em&gt;.</summary>
		public string Content { get; set; }

		/// <summary>The sample's tags.</summary>
		public ICollection<string> Keywords { get; set; }
	}
}
