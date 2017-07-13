using SolrNet.Attributes;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.Application.Model
{
	public class SampleSearchItem
	{
		[SolrUniqueKey("id")]
		public string Id { get; set; }

		[SolrField("title")]
		public string Title { get; set; }

		[SolrField("url")]
		public string Link { get; set; }

		[SolrField("content")]
		public string Content { get; set; }

		[SolrField("keywords")]
		public ICollection<string> Keywords { get; set; }

		[SolrField("ig_platform")]
		public string Platform { get; set; }

		[SolrField("ig_product")]
		public string ProductName { get; set; }

		[SolrField("ig_control_group")]
		public ICollection<string> Groups { get; set; }

		[SolrField("ig_control_friendly")]
		public ICollection<string> Controls { get; set; }

		[SolrField("ig_category")]
		public string ContentType { get; set; }
	}
}