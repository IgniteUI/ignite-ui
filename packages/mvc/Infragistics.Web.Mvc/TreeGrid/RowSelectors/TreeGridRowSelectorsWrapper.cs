#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region TreeGridRowSelectorsWrapper
	/// <summary>
	/// wrapper around TreeGridRowSelectors, allows for chained calls and fluent syntax
	/// </summary>
	public class TreeGridRowSelectorsWrapper : BaseGridRowSelectorsWrapper<TreeGridRowSelectors, TreeGridRowSelectorsWrapper>
	{
		#region Chained methods

		/// <summary>
		/// Sets/gets row selector numbering mode.
		/// </summary>
		/// <param name="rowSelectorNumberingMode"></param>
		/// <returns></returns>
		public TreeGridRowSelectorsWrapper RowSelectorNumberingMode(TreeGridRowSelectorNumberingMode rowSelectorNumberingMode)
		{
			this.f.RowSelectorNumberingMode = rowSelectorNumberingMode;
			return this;
		}
		/// <summary>
		/// Sets checkbox mode
		/// </summary>
		/// <param name="checkBoxMode"></param>
		/// <returns></returns>
		public TreeGridRowSelectorsWrapper CheckBoxMode(TreeGridCheckBoxMode checkBoxMode)
		{
			this.f.CheckBoxMode = checkBoxMode;
			return this;
		}

		#endregion //Chained methods

	}
	#endregion //TreeGridRowSelectorsWrapper
}