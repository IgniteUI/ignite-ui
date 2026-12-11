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
	public class PageHeaderModel : PageCaptionModel
	{
		#region private members

		#endregion
		
		#region Constructor
		/// <summary>
		/// Create PageHeaderModel
		/// </summary>
		public PageHeaderModel()
			: base()
		{
		}
		/// <summary>
		/// Create PageHeaderModel with given context
		/// </summary>
		/// <param name="context">The view context</param>
		public PageHeaderModel(ViewContext context)
			: base(context)
		{
		}
		#endregion // Constructor

		#region Public Properties

        #region Introduced in JQM 1.4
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
					_selector = ":jqmData(role='header')";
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