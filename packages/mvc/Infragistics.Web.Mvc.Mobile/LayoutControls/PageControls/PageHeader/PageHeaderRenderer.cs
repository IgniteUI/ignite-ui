using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class PageHeaderRenderer: ToolBarRenderer
	{
		#region Constructor
		public PageHeaderRenderer(HtmlHelper helper, PageHeaderModel model)
			: base(helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._pageHeader = model;
		}
		#endregion //Constructor

		#region Members
		private PageHeaderModel _pageHeader;
		#endregion

		#region Public Properties

		#endregion //Public Properties

		#region Overrides		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "header";
			}
		}
		#endregion

	}
}