using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	#region FilteringCustomConditionWrapper
	/// <summary>
	/// Wrapper around the filtering custom condition object
	/// </summary>
	public class FilteringCustomConditionWrapper
	{
		#region Members
		private FilteringCustomCondition f = new FilteringCustomCondition();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.FilteringCustomCondition.LabelText"/>
		/// </summary>
		/// <param name="labelText"></param>
		/// <returns></returns>
		public FilteringCustomConditionWrapper LabelText(string labelText)
		{
			f.LabelText = labelText;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.FilteringCustomCondition.ExpressionText"/>
		/// </summary>
		/// <param name="expressionText"></param>
		/// <returns></returns>
		public FilteringCustomConditionWrapper ExpressionText(string expressionText)
		{
			f.ExpressionText = expressionText;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.FilteringCustomCondition.RequireExpr"/>
		/// </summary>
		/// <param name="requireExpr"></param>
		/// <returns></returns>
		public FilteringCustomConditionWrapper RequireExpr(bool? requireExpr)
		{
			f.RequireExpr = requireExpr;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.FilteringCustomCondition.FilterImgIcon"/>
		/// </summary>
		/// <param name="filterImgIcon"></param>
		/// <returns></returns>
		public FilteringCustomConditionWrapper FilterImgIcon(string filterImgIcon)
		{
			f.FilterImgIcon = filterImgIcon;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.FilteringCustomCondition.FilterFunc"/>
		/// </summary>
		/// <param name="filterFunc"></param>
		/// <returns></returns>
		public FilteringCustomConditionWrapper FilterFunc(string filterFunc)
		{
			f.FilterFunc = filterFunc;
			return this;
		}
		#endregion //Chained Methods

		#region Reference to FilteringCustomCondition
		/// <summary>
		/// <see cref="FilteringCustomCondition"/>
		/// </summary>
		public FilteringCustomCondition CustomCondition
		{
			get
			{
				return this.f;
			}
		}
		#endregion // Reference to FilteringCustomCondition
	}
	#endregion //FilteringCustomConditionWrapper
}