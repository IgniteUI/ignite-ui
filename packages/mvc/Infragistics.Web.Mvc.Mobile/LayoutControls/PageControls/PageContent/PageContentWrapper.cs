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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.PageContentModel"/> model.
	/// </summary>
	public class PageContentWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public PageContentModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public PageContentWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new PageContentModel(this._helper.ViewContext);
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the PageContent model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public PageContentWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public PageContentWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public PageContentWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public PageContentWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the content widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public PageContentModel BeginRender()
		{
			new PageContentRenderer(this._helper, this.Model).BeginRender();
			return this.Model;
		}

		/// <summary>
		/// Renders the closing tag for the content after all content has been written
		/// </summary>
		public MvcHtmlString EndRender()
		{
			return new MvcHtmlString(new PageContentRenderer(this._helper, this.Model).EndRender());
		}
		#endregion // Public Methods
	}
}