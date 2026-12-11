using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class PopupRenderer: ContentRenderer
	{
		#region Constructor
		public PopupRenderer(HtmlHelper helper, PopupModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._popup = model;
		}
		#endregion //Constructor

		#region Members
		private PopupModel _popup;
		#endregion

		#region Public Properties
		
		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return string.Empty; }
		}
		
		#endregion //Public Properties

		#region Overrides

		/// <summary>
		/// This handled in order to render the options
		/// </summary>
		protected override void BeforeRenderingElement(TagBuilder tag)
		{
			base.BeforeRenderingElement(tag);
			tag.MergeAttribute("type", "Popup");
		}
		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "popup";
			}
		}

		/// <summary>
		/// A string representing the minimum version of jquery mobile required for this widget
		/// </summary>
		protected override string MinimumJQueryMobileVersion
		{
			get
			{
				return "1.2";
			}
		}
		#endregion

	}
}