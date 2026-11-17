#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.PageHeaderModel"/> model.
	/// </summary>
	public class PageHeaderWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public PageHeaderModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public PageHeaderWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new PageHeaderModel(this._helper.ViewContext);
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the PageHeader model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public PageHeaderWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public PageHeaderWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// Sets the PageCaptionModel model <see cref="PageCaptionModel.FixedOptions"/>.
		/// </summary>
		/// <param name="builder">The PageCaptionModel FixedOptions.</param>
		/// <returns>self</returns>
		public PageHeaderWrapper FixedOptions(Action<FixedToolBarOptionsWrapper> builder)
		{
			var b = new FixedToolBarOptionsWrapper();
			builder(b);
			this.Model.FixedOptions = b.Model;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public PageHeaderWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

        #region Introduced in JQM 1.4

        /// <summary>
        /// <see cref="PageHeaderModel.BackButtonText" />property introduced in JQM 1.4
        /// </summary>
        /// <param name="backButtonText"></param>
        /// <returns></returns>
        public PageHeaderWrapper BackButtonText(string backButtonText)
        {
            this.Model.BackButtonText = backButtonText;
            return this;
        }

        /// <summary>
        /// <see cref="PageHeaderModel.AddBackButton"/>property introduced in JQM 1.4
        /// </summary>
        /// <param name="addBackButton"></param>
        /// <returns></returns>
        public PageHeaderWrapper AddBackButton(bool addBackButton)
        {
            this.Model.AddBackButton = addBackButton;
            return this;
        }

        /// <summary>
        /// <see cref="PageHeaderModel.BackButtonTheme"/>property introduced in JQM 1.4
        /// </summary>
        /// <param name="backButtonTheme"></param>
        /// <returns></returns>
        public PageHeaderWrapper BackButtonTheme(string backButtonTheme)
        {
            this.Model.BackButtonTheme = backButtonTheme;
            return this;
        }

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public PageHeaderWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion
        #endregion
        #endregion //Setters (Chaining)

        #region Public Methods
        /// <summary>
		/// Render the header widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public PageHeaderModel BeginRender()
		{
			new PageHeaderRenderer(this._helper, this.Model).BeginRender();
			return this.Model;
		}

		/// <summary>
		/// Renders the closing tag for the header after all content has been written
		/// </summary>
		public MvcHtmlString EndRender()
		{
			return new MvcHtmlString(new PageHeaderRenderer(this._helper, this.Model).EndRender());
		}
		#endregion // Public Methods
	}
}