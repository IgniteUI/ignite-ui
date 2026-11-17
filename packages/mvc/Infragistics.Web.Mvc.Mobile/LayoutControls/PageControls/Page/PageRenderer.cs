using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class PageRenderer: ContentRenderer
	{
		#region Constructor
		public PageRenderer(HtmlHelper helper, PageModel model)
			: base(helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._page = model;
		}
		#endregion //Constructor

		#region Members
		private PageModel _page;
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
				return "page";
			}
		}
		#endregion

	}
}