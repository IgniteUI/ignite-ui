using Infragistics.Web.Mvc.TreeGrid.Updating;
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
        /// locale settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public TreeGridUpdatingWrapper Locale(Action<TreeGridUpdatingLocaleBuilder<TreeGridUpdatingLocale>> builder)
        {
            var b = new TreeGridUpdatingLocaleBuilder<TreeGridUpdatingLocale>();
            builder(b);
            this.f.Locale = b.Locale;
            return this;
        }
		/// <summary>
		/// Specifies whether to enable or disable adding children to rows.
		/// </summary>
		/// <param name="isEnabled"></param>
		/// <returns></returns>
		public TreeGridUpdatingWrapper EnableAddChild(bool isEnabled)
		{
			this.f.EnableAddChild = isEnabled;
			return this;
		}
		#endregion //Chained methods

	}
	#endregion //TreeGridUpdatingWrapper
}