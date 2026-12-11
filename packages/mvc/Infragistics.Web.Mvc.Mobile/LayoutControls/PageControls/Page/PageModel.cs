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
	/// Class describing options available for the Mobile Page.
	/// </summary>
	public class PageModel : ContentModel
	{
		#region private members

		#endregion
		
		#region Constructor
		/// <summary>
		/// Create PageModel
		/// </summary>
		public PageModel()
			: base()
		{
		}
		/// <summary>
		/// Create PageModel
		/// </summary>
		/// <param name="context">The view context</param>
		public PageModel(ViewContext context)
			: base(context)
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the ID of the page's div.  If no Url is set, this is implicitily used as the url
		/// attribute on the client.
		/// </summary>
		public new string ID
		{
			get;
			set;
		}

		/// <summary>
		/// Gets/sets the url associated with this page.  Have links point to this as
		/// their href in order to navigate to this page.
		/// </summary>
		public string Url
		{
			get { return GetString("url"); }
			set { SetString("url", value); }
		}
        #region Deprecated in JQM 1.4
        /// <summary>
		///Gets/sets the text for the generated back button (if there is one).
		/// </summary>       
		public string BackButtonText
		{
			get { return GetString("backBtnText"); }
			set { SetString("backBtnText", value); }
		}

		/// <summary>
		/// Gets/sets whether to generate a back button in the header      
		/// </summary>
		public bool? AddBackButton
		{
			get { return GetBool("addBackBtn"); }
			set { SetBool("addBackBtn", value); }
		}

		/// <summary>
		/// Gets/sets the theme for the generated back button (if there is one)     
		/// </summary>
		public string BackButtonTheme
		{
			get { return GetString("backBtnTheme"); }
			set { SetString("backBtnTheme", value); }
		}

        #endregion
        /// <summary>
		/// Gets/sets the text for the generated close button if this page is a dialog (if there is one)       
		/// </summary>
		public string CloseButtonText
		{
			get { return GetString("closeBtnText"); }
			set { SetString("closeBtnText", value); }
		}

		/// <summary>
		/// Gets/sets whether to cache this page in the dom
		/// </summary>
		public bool? DomCache
		{
			get { return GetBool("domCache"); }
			set { SetBool("domCache", value); }
		}

		/// <summary>
		/// Gets/sets the swatch to use for the overlay theme for this page
		/// </summary>
		public string OverlayTheme
		{
			get { return GetString("overlayTheme"); }
			set { SetString("overlayTheme", value); }
		}

		/// <summary>
		/// Gets/sets the title to be used when the page is shown
		/// </summary>
		public string Title
		{
			get { return GetString("title"); }
			set { SetString("title", value); }
		}

        /// <summary>
        /// Gets/sets whether dialog styling should be applied to the page
        /// </summary>
        public bool? Dialog
        {
            get { return GetBool("dialog"); }
            set { SetBool("dialog", value); }
        }


		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find Page widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='page')";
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
		public override string IdName { get { return "Page"; } }
		#endregion
	}
}