using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class PageContentRenderer: ContentRenderer
	{
		#region Constructor
		public PageContentRenderer(HtmlHelper helper, PageContentModel model)
			: base(helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._pageContent = model;
		}
		#endregion //Constructor

		#region Members
		private PageContentModel _pageContent;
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
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "content";
			}
		}
        /// <summary>
		/// This handled in order to render the additional options
		/// </summary>
        protected override void BeforeRenderingElement(TagBuilder tag)
        {
            base.BeforeRenderingElement(tag);
            tag.AddCssClass("ui-content");     
        }
		#endregion

	}
}