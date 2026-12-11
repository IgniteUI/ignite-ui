using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;

namespace Infragistics.Web.Mvc
{
	internal class RatingVoteCSSListHelperModel : IModel
	{
		public List<RatingVoteCSS> List { get; set; }

		public RatingVoteCSSListHelperModel()
		{
			List = new List<RatingVoteCSS>();
		}

		public RatingVoteCSSListHelperModel(List<RatingVoteCSS> list)
		{
			List = list;
		}

		public string ToJson()
		{
			IEnumerable<string> jsonItems = List.Select(css => css.ToJson()).Where(s => s != null);

			if (jsonItems.Count() == 0)
				return null;

			StringBuilder sb = new StringBuilder();
			sb.Append("{ ");
			sb.Append(jsonItems.First());

			foreach (var jsonItem in jsonItems.Skip(1))
			{
				sb.AppendFormat(", {0}", jsonItem);
			}

			sb.Append(" }");

			return sb.ToString();
		}
	}
}