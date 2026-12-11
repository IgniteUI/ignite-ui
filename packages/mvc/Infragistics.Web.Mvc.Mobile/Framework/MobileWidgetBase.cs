using System;
using System.Collections.Generic;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// A base class for mobile widgets that contains common properties
	/// </summary>
	public abstract class MobileWidgetBase : MobileModelBase
	{
		/// <summary>
		/// Gets/sets the swatch to use as the main theme for this widget
		/// </summary>
		public virtual string Theme
		{
			get { return GetString("theme"); }
			set { SetString("theme", value); }
		}

		/// <summary>
		/// Gets/sets whether to render with mini styles
		/// </summary>
		public virtual bool? Mini
		{
			get { return GetBool("mini"); }
			set { SetBool("mini", value); }
		}

		/// <summary>
		/// Gets/sets whether to use the native look and feel (not enhanced)
		/// </summary>
		public virtual bool UseNative
		{
			get { return GetString("role") == "none"; }
			set
			{
				if (value)
					SetString("role", "none");
				else
					this.Store.Remove("role");
			}
		}

		/// <summary>
		/// Sets custom attributes for main html element used by control
		/// </summary>
		/// <remarks>
		/// <p class="body">Dictionary of attributes passed to TagBuilder.MergeAttributes(value).</p>
		/// </remarks>
		public IDictionary<string, object> HtmlAttributes { get; set; }
	}
}
