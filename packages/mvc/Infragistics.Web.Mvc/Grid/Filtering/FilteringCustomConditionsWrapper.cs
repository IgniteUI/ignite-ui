using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	#region FilteringCustomConditionsWrapper
	/// <summary>
	/// Wrapper around the filtering custom conditions object
	/// </summary>
	public class FilteringCustomConditionsWrapper
	{
		#region Members
		private FilteringCustomConditions f = new FilteringCustomConditions();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// Set list of custom filtering conditions for this column
		/// </summary>
		/// <param name="condition"></param>
		/// <param name="cond"></param>
		/// <returns></returns>
		public FilteringCustomConditionsWrapper AddCustomCondition(string condition, Action<FilteringCustomConditionWrapper> cond)
		{
			var w = new FilteringCustomConditionWrapper();
			cond(w);
			this.f.AddCustomCondition(condition, w.CustomCondition);
			return this;
		}
		#endregion //Chained Methods

		#region Reference to FilteringCustomConditions
		/// <summary>
		/// <see cref="FilteringCustomCondition"/>
		/// </summary>
		public FilteringCustomConditions CustomConditions
		{
			get
			{
				return this.f;
			}
		}
		#endregion // Reference to ResponsiveSetting
	}
	#endregion //FilteringCustomConditionWrapper
}