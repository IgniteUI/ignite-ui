using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class MobileNavBarRenderer: MobileRendererBase
	{
		#region Constructor
		public MobileNavBarRenderer(HtmlHelper helper, NavBarModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._navBar = model;
		}
		#endregion //Constructor


		#region Members
		private NavBarModel _navBar;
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
			TagBuilder innerUL = new TagBuilder("ul");
			string optionsHtml = "";
			foreach (NavBarItem item in this._navBar.Items)
			{
				TagBuilder anchor = new TagBuilder("a");
				if (!string.IsNullOrEmpty(item.Text))
					anchor.InnerHtml = item.Text;
				if (!string.IsNullOrEmpty(item.NavigateUrl))
					anchor.MergeAttribute("href", item.NavigateUrl);
				if (!string.IsNullOrEmpty(this._navBar.Theme) && string.IsNullOrEmpty(item.Theme))
					item.Theme = this._navBar.Theme;
				anchor.MergeAttributes(item.ToHtmlAttributes());
				optionsHtml += "<li>" + anchor.ToString(TagRenderMode.Normal) + "</li>";
			}
			innerUL.InnerHtml = optionsHtml;
			tag.InnerHtml = innerUL.ToString(TagRenderMode.Normal);
		}

		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "navbar";
			}
		}
		#endregion

	}
}