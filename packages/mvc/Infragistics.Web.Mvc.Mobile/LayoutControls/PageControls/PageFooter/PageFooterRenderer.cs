using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class PageFooterRenderer : ToolBarRenderer
	{
		#region Constructor
		public PageFooterRenderer(HtmlHelper helper, PageFooterModel model)
			: base(helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._pageFooter = model;
		}
		#endregion //Constructor

		#region Members
		private PageFooterModel _pageFooter;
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
				return "footer";
			}
		}
		#endregion

	}
}