using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	#region TreeGridUpdatingWrapper
	/// <summary>
	/// wrapper for the Updating feature
	/// </summary>
	public class TreeGridUpdatingWrapper : BaseGridUpdatingWrapper<TreeGridUpdating, TreeGridUpdatingWrapper>
	{
		#region Chained methods
		/// <summary>
		/// Specifies the label of the add child button in touch environment.
		/// </summary>
		/// <param name="label"></param>
		/// <returns></returns>
		public TreeGridUpdatingWrapper AddChildButtonLabel(string label)
		{
			this.u.AddChildButtonLabel = label;
			return this;
		}
		/// <summary>
		/// Specifies the add child tooltip text.
		/// </summary>
		/// <param name="tooltip"></param>
		/// <returns></returns>
		public TreeGridUpdatingWrapper AddChildTooltip(string tooltip)
		{
			this.u.AddChildTooltip = tooltip;
			return this;
		}
		/// <summary>
		/// Specifies whether to enable or disable adding children to rows.
		/// </summary>
		/// <param name="isEnabled"></param>
		/// <returns></returns>
		public TreeGridUpdatingWrapper EnableAddChild(bool isEnabled)
		{
			this.u.EnableAddChild = isEnabled;
			return this;
		}
		#endregion //Chained methods

	}
	#endregion //TreeGridUpdatingWrapper
}