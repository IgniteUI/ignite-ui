using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class CollapsibleSetRenderer : ContentRenderer
	{
		#region Constructor
		public CollapsibleSetRenderer(HtmlHelper helper, CollapsibleSetModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._collapsibleSet = model;
		}
		#endregion //Constructor

		#region Members
		private CollapsibleSetModel _collapsibleSet;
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
		}
		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "collapsible-set";
			}
		}
		#endregion

	}
}