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
    /// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.PageModel"/> model.
    /// </summary>
    public class PageWrapper
    {
        #region Members
        private HtmlHelper _helper;
        #endregion // Members

        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public PageModel Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="helper"></param>
        public PageWrapper(HtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new PageModel();
        }
        #endregion //Constructor

        #region Setters (Chaining)

        /// <summary>
        /// Gets/sets the ID of the Page model.  If no Url is set, this is implicitily used as the url
        /// attribute on the client.
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        public PageWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// <see cref="MobileWidgetBase.Theme"/>
        /// </summary>
        /// <param name="theme"></param>
        /// <returns></returns>
        public PageWrapper Theme(string theme)
        {
            this.Model.Theme = theme;
            return this;
        }

        /// <summary>
        /// Sets the page's <see cref="PageModel.Url"/> attribute.  Have links point to this as
        /// their href in order to navigate to this page.
        /// </summary>
        /// <param name="url"></param>
        /// <returns></returns>
        public PageWrapper Url(string url)
        {
            this.Model.Url = url;
            return this;
        }
        #region Deprecated in JQM 1.4
        /// <summary>
        /// <see cref="PageModel.BackButtonText"/>property deprecated in JQM 1.4
        /// </summary>
        /// <param name="backButtonText"></param>
        /// <returns></returns>
        public PageWrapper BackButtonText(string backButtonText)
        {
            this.Model.BackButtonText = backButtonText;
            return this;
        }

        /// <summary>
        /// <see cref="PageModel.AddBackButton"/> property deprecated in JQM 1.4
        /// </summary>
        /// <param name="addBackButton"></param>
        /// <returns></returns>
        public PageWrapper AddBackButton(bool addBackButton)
        {
            this.Model.AddBackButton = addBackButton;
            return this;
        }

        /// <summary>
        /// <see cref="PageModel.BackButtonTheme"/>property deprecated in JQM 1.4
        /// </summary>
        /// <param name="backButtonTheme"></param>
        /// <returns></returns>
        public PageWrapper BackButtonTheme(string backButtonTheme)
        {
            this.Model.BackButtonTheme = backButtonTheme;
            return this;
        }
        #endregion

        /// <summary>
        /// <see cref="PageModel.CloseButtonText"/>
        /// </summary>
        /// <param name="closeButtonText"></param>
        /// <returns></returns>
        public PageWrapper CloseButtonText(string closeButtonText)
        {
            this.Model.CloseButtonText = closeButtonText;
            return this;
        }

        /// <summary>
        /// <see cref="PageModel.DomCache"/>
        /// </summary>
        /// <param name="domCache"></param>
        /// <returns></returns>
        public PageWrapper DomCache(bool domCache)
        {
            this.Model.DomCache = domCache;
            return this;
        }

        /// <summary>
        /// <see cref="PageModel.OverlayTheme"/>
        /// </summary>
        /// <param name="overlayTheme"></param>
        /// <returns></returns>
        public PageWrapper OverlayTheme(string overlayTheme)
        {
            this.Model.OverlayTheme = overlayTheme;
            return this;
        }

        /// <summary>
        /// <see cref="PageModel.Title"/>
        /// </summary>
        /// <param name="title"></param>
        /// <returns></returns>
        public PageWrapper Title(string title)
        {
            this.Model.Title = title;
            return this;
        }

        /// <summary>
        /// <see cref="MobileWidgetBase.HtmlAttributes"/>
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public PageWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// <see cref="PageModel.Dialog"/>
        /// </summary>
        /// <param name="dialog"></param>
        /// <returns></returns>
        public PageWrapper Dialog(bool? dialog)
        {
            this.Model.Dialog = dialog;
            return this;
        }

        #endregion //Setters (Chaining)

        #region Public Methods
        /// <summary>
        /// Render the page widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns></returns>
        public PageModel BeginRender()
        {
            new PageRenderer(this._helper, this.Model).BeginRender();
            return this.Model;
        }

        /// <summary>
        /// Renders the closing tag for the page after all content has been written
        /// </summary>
        public MvcHtmlString EndRender()
        {
            return new MvcHtmlString(new PageRenderer(this._helper, this.Model).EndRender());
        }
        #endregion // Public Methods
    }
}