using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for the <see cref="LayoutManagerModel"/> widget
    /// </summary>
    public class LayoutManagerWrapper
    {
        #region Members

        IHtmlHelper _helper;

        #endregion

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="LayoutManagerWrapper"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public LayoutManagerWrapper(IHtmlHelper helper)
        {
            _helper = helper;
            this.Model = new LayoutManagerModel();
        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the model.
        /// </summary>
        /// <value>
        /// The model.
        /// </value>
        private LayoutManagerModel Model { get; set; }

        #endregion

        #region Setters

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutManagerModel.ID"/>.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <returns>self</returns>
        public LayoutManagerWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutManagerModel.HtmlAttributes"/>.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>self</returns>
        public LayoutManagerWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutManagerModel.LayoutMode"/>.
        /// </summary>
        /// <param name="layoutMode">The layout mode.</param>
        /// <returns>self</returns>
        public LayoutManagerWrapper LayoutMode(string layoutMode)
        {
            this.Model.LayoutMode = layoutMode;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutManagerModel.ItemCount"/>.
        /// </summary>
        /// <param name="itemCount">The item count.</param>
        /// <returns>self</returns>
        public LayoutManagerWrapper ItemCount(int? itemCount)
        {
            this.Model.ItemCount = itemCount;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutManagerModel.GridLayout"/>.
        /// </summary>
        /// <param name="gridLayout">The grid layout.</param>
        /// <returns>self</returns>
        public LayoutManagerWrapper GridLayout(Action<GridLayoutWrapper> gridLayout)
        {
            GridLayoutWrapper wrapper = new GridLayoutWrapper(this.Model.GridLayout);
            gridLayout(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutManagerModel.BorderLayout"/>.
        /// </summary>
        /// <param name="borderLayout">The border layout.</param>
        /// <returns>self</returns>
        public LayoutManagerWrapper BorderLayout(Action<BorderLayoutWrapper> borderLayout)
        {
            BorderLayoutWrapper wrapper = new BorderLayoutWrapper(this.Model.BorderLayout);
            borderLayout(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutManagerModel.Items"/>.
        /// </summary>
        /// <param name="builderAction">The items builder.</param>
        /// <returns>self</returns>
        public LayoutManagerWrapper Items(Action<LayoutConfigurationItemBuilder> builderAction)
        {
            this.Model.Items.Clear();
            LayoutConfigurationItemBuilder builder = new LayoutConfigurationItemBuilder(this.Model.Items);
            builderAction(builder);
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutManagerModel.Width"/>.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public LayoutManagerWrapper Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutManagerModel.Height"/>.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public LayoutManagerWrapper Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        #endregion

        #region Public Methods   
     
        /// <summary>
        /// Render the layout manager widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>Html String</returns>
        public HtmlString Render()
        {
            return new HtmlString(new LayoutManagerRenderer(this._helper, this.Model).Render());
        }

        #endregion
    }
}