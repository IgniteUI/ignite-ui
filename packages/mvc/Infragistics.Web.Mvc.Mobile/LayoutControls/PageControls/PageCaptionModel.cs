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
	/// Class describing options available for the Mobile PageHeader.
	/// </summary>
	public class PageCaptionModel : ContentModel
	{
		#region Members
		private FixedToolBarOptionsModel _fixedOptions;
		#endregion

		#region Constructor
		/// <summary>
		/// Create PageCaptionModel
		/// </summary>
		public PageCaptionModel()
			: base()
		{
		}
		/// <summary>
		/// Create PageCaptionModel with given context
		/// </summary>
		/// <param name="context">The view context</param>
		public PageCaptionModel(ViewContext context)
			: base(context)
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// An object containing the options for making this caption fixed
		/// </summary>
		public FixedToolBarOptionsModel FixedOptions
		{
			get
			{
				if (_fixedOptions == null)
				{
					_fixedOptions = new FixedToolBarOptionsModel(this);
				}
				return _fixedOptions;
			}
			internal set
			{
				_fixedOptions = value;
			}
		}

		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find PageHeader widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='slider')";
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
		public override string IdName { get { return "PageHeader"; } }
		#endregion
	}
}