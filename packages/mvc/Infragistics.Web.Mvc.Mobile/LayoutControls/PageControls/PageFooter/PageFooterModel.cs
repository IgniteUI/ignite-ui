#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Class describing options available for the Mobile PageFooter.
	/// </summary>
	public class PageFooterModel : PageCaptionModel
	{
		#region private members
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create PageFooterModel
		/// </summary>
		public PageFooterModel()
			: base()
		{
		}
		/// <summary>
		/// Create PageFooterModel
		/// </summary>
		/// <param name="context">The view context</param>
		public PageFooterModel(ViewContext context)
			: base(context)
		{
		}
		#endregion // Constructor

		#region Public Properties

		#region Default Rendering options

		#endregion

		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find PageFooter widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='footer')";
				return _selector;
			}
			set
			{
				_selector = value;
			}
		}

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "PageFooter"; } }
		#endregion
	}
}