using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Globalization;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Adds custom css classes for vote-item at particular index.
	/// </summary>
	public class RatingVoteCSS : IModel
	{
		/// <summary>
		/// Index of item within VoteCount.
		/// </summary>
		public int ItemIndex { get; set; }

		/// <summary>
		/// Name of css class for empty state.
		/// </summary>
		public string EmptyCss { get; set; }

		/// <summary>
		/// Name of css class for selected state.
		/// </summary>
		public string SelectedCss { get; set; }

		/// <summary>
		/// Name of css class for hover state.
		/// </summary>
		public string HoverCss { get; set; }

		/// <summary>
		/// <see cref="IModel.ToJson()"/>
		/// </summary>
		/// <returns></returns>
		public string ToJson()
		{
			Func<string, string> escapeString = (s) => s.Replace("'", "\\'");

			string item = string.Empty;
			if (!string.IsNullOrEmpty(EmptyCss))
				item += "0:'" + escapeString(EmptyCss) + "'";
			if (!string.IsNullOrEmpty(SelectedCss))
			{
				if (!string.IsNullOrEmpty(item))
					item += ", ";
				item += "1:'" + escapeString(SelectedCss) + "'";
			}
			if (!string.IsNullOrEmpty(HoverCss))
			{
				if (!string.IsNullOrEmpty(item))
					item += ", ";
				item += "2:'" + escapeString(HoverCss) + "'";
			}

			if (string.IsNullOrEmpty(item))
				return null;

			return ItemIndex.ToString(CultureInfo.InvariantCulture) + ":{" + item + "}";
		}
	}
}