using System.Collections.Generic;

namespace IgniteUI.SamplesBrowser.Application.Model
{
	public class SearchResults
	{
		public string Query { get; set; }
		public int PageIndex { get; set; }
		public int PageSize { get; set; }
		public IEnumerable<SampleSearchItem> Items { get; set; }
		public int TotalCount { get; set; }
	}
}
