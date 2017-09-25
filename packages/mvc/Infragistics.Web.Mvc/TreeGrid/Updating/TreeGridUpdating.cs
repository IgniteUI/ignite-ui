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
        /// Defines locale specific options of igTreeGrid
        /// </summary>
        public Infragistics.Web.Mvc.TreeGrid.Updating.TreeGridUpdatingLocale Locale
        {
            get { return GetValue<Infragistics.Web.Mvc.TreeGrid.Updating.TreeGridUpdatingLocale>("locale"); }
            set { SetValue<Infragistics.Web.Mvc.TreeGrid.Updating.TreeGridUpdatingLocale>("locale", value); }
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