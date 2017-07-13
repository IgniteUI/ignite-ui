using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.Application.Model
{
	public class SearchResults
	{
		public int PageIndex { get; set; }
		public int PageSize { get; set; }
		public IEnumerable<SampleSearchItem> Items { get; set; }
		public int TotalCount { get; set; }
		public bool QueryError { get; set; }
		public IEnumerable<KeyValuePair<string, int>> Controls { get; set; }
	}
}