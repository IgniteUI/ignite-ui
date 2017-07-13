using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// <see cref="GridUpdating"/>
	/// </summary>
	public class TreeGridUpdating : GridUpdating
	{
		#region Public Properties
		/// <summary>
		/// Specifies the add child tooltip text.
		/// </summary>
		public string AddChildTooltip
		{
			get { return GetString("addChildTooltip"); }
			set { SetString("addChildTooltip", value); }
		}
		/// <summary>
		/// Specifies the label of the add child button in touch environment.
		/// </summary>
		public string AddChildButtonLabel
		{
			get { return GetString("addChildButtonLabel"); }
			set { SetString("addChildButtonLabel", value); }
		}
		/// <summary>
		/// Specifies whether to enable or disable adding children to rows.
		/// </summary>
		public bool? EnableAddChild
		{
			get { return GetBool("enableAddChild"); }
			set { SetBool("enableAddChild", value); }
		}
		#endregion //Public Properties
	}
}