using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class LinkRenderer: MobileRendererBase
	{
		#region Constructor
		public LinkRenderer(HtmlHelper helper, LinkModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._link = model;
		}
		#endregion //Constructor

		#region Members
		private LinkModel _link;
		#endregion

		#region Public Properties
		/// <summary>
		/// Returns the tag name to render for the main element
		/// </summary>
		protected override string TagName
		{
			get
			{
				return "a";
			}
		}
		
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
			if (!string.IsNullOrEmpty(_link.NavigateUrl))
				tag.MergeAttribute("href", this._link.NavigateUrl);
			if (!string.IsNullOrEmpty(_link.Target))
				tag.MergeAttribute("target", this._link.Target);
			if (!string.IsNullOrEmpty(this._link.Text))
				tag.InnerHtml = this._link.Text;
		}
		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return string.Empty;
			}
		}
		#endregion

	}
}