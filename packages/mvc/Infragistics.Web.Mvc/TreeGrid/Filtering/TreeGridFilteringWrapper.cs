#region usings
using Infragistics.Web.Mvc.TreeGrid.Filtering;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
	#region TreeGridFilteringWrapper
	/// <summary>
	/// wrapper around GridFiltering, allows for chained calls and fluent syntax
	/// </summary>
	public class TreeGridFilteringWrapper : BaseGridFilteringWrapper<TreeGridFiltering, TreeGridFilteringWrapper>
	{
		#region Chained methods
        /// <summary>
        /// locale settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public TreeGridFilteringWrapper Locale(Action<TreeGridFilteringLocaleBuilder<TreeGridFilteringLocale>> builder)
        {
            var b = new TreeGridFilteringLocaleBuilder<TreeGridFilteringLocale>();
            builder(b);
            this.f.Locale = b.Locale;
            return this;
        }
		/// <summary>
		/// specifies from which data bound level to be applied filtering - 0 is the first level
		/// </summary>
		/// <param name="fromLevel"></param>
		/// <returns></returns>
		public TreeGridFilteringWrapper FromLevel(int fromLevel)
		{
			this.f.FromLevel = fromLevel;
			return this;
		}
		/// <summary>
		/// specifies to which data bound level to be applied filtering - if -1 filtering should be applied to the last data bound level
		/// </summary>
		/// <param name="toLevel"></param>
		/// <returns></returns>
		public TreeGridFilteringWrapper ToLevel(int toLevel)
		{
			this.f.ToLevel = toLevel;
			return this;
		}
		/// <summary>
		/// if showWithAncestorsAndDescendants show child records(if any) - even if child records don't match filtering conditions. If showWithAncestors show only those records that match filtering conditions(and their parent records) and do not show child records(if any) that don't match filtering conditions
		/// </summary>
		/// <param name="displayMode"></param>
		/// <returns></returns>
		public TreeGridFilteringWrapper DisplayMode(TreeGridFilteringDisplayMode displayMode)
		{
			this.f.DisplayMode = displayMode;
			return this;
		}
		/// <summary>
		/// Name of property in dataRecord object - indicates whether dataRow matches filtering conditions.
		/// </summary>
		/// <param name="matchFiltering"></param>
		/// <returns></returns>
		public TreeGridFilteringWrapper MatchFiltering(string matchFiltering)
		{
			this.f.MatchFiltering = matchFiltering;
			return this;
		}
		#endregion //Chained methods
	}
	#endregion //GridFilteringWrapper
}