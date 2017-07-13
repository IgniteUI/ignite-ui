#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
	#region TreeGridSortingWrapper
	/// <summary>
	/// wrapper around TreeGridSorting, allows for chained calls and fluent syntax
	/// </summary>
	public class TreeGridSortingWrapper : BaseGridSortingWrapper<TreeGridSorting, TreeGridSortingWrapper>
	{
		#region Chained methods
		/// <summary>
		/// specifies from which data bound level to be applied sorting - 0 is the first level
		/// </summary>
		/// <param name="fromLevel"></param>
		/// <returns></returns>
		public TreeGridSortingWrapper FromLevel(int fromLevel)
		{
			this.s.FromLevel = fromLevel;
			return this;
		}
		/// <summary>
		/// specifies to which data bound level to be applied sorting - if -1 filtering should be applied to the last data bound level
		/// </summary>
		/// <param name="toLevel"></param>
		/// <returns></returns>
		public TreeGridSortingWrapper ToLevel(int toLevel)
		{
			this.s.ToLevel = toLevel;
			return this;
		}
		#endregion //Chained methods

	}
	#endregion //TreeGridSortingWrapper
}