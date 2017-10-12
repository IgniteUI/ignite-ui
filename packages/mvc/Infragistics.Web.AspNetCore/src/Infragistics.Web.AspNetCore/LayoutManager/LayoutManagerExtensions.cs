using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// HTML Helper extension methods for the igLayoutManager control
    /// </summary>    
    public partial class InfragisticsSuite<TModel>
    {
        #region igLayoutManager Extensions

        /// <summary>
        /// Renders the specified Layout Manager Model.
        /// </summary>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.System.ArgumentNullException">LayoutManagerModel</exception>
        public HtmlString LayoutManager(LayoutManagerModel LayoutManagerModel)
        {
            if (LayoutManagerModel == null)
                throw new System.ArgumentNullException("LayoutManagerModel");

            LayoutManagerRenderer renderer = new LayoutManagerRenderer(this.Helper, LayoutManagerModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified LayoutManager model and html attributes.
        /// </summary>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.System.ArgumentNullException">LayoutManagerModel</exception>
        public HtmlString LayoutManager(LayoutManagerModel LayoutManagerModel, IDictionary<string, object> htmlAttributes)
        {
            if (LayoutManagerModel == null)
                throw new System.ArgumentNullException("LayoutManagerModel");

            LayoutManagerModel.HtmlAttributes = htmlAttributes;
            LayoutManagerRenderer renderer = new LayoutManagerRenderer(this.Helper, LayoutManagerModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified LayoutManager model and html attributes.
        /// </summary>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.System.ArgumentNullException">LayoutManagerModel</exception>
        public HtmlString LayoutManager(LayoutManagerModel LayoutManagerModel, object htmlAttributes)
        {
            if (LayoutManagerModel == null)
                throw new System.ArgumentNullException("LayoutManagerModel");

            LayoutManagerModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            LayoutManagerRenderer renderer = new LayoutManagerRenderer(this.Helper, LayoutManagerModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.System.ArgumentNullException">
        /// id
        /// or
        /// TileManagerModel
        /// </exception>
        /// <exception cref="System.ArgumentException"></exception>
        public HtmlString LayoutManager(string id, LayoutManagerModel LayoutManagerModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (LayoutManagerModel == null)
                throw new System.ArgumentNullException("TileManagerModel");

            LayoutManagerModel.ID = id;

            return new HtmlString(new LayoutManagerRenderer(this.Helper, LayoutManagerModel).Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.System.ArgumentNullException">
        /// id
        /// or
        /// TileManagerModel
        /// </exception>
        /// <exception cref="System.ArgumentException"></exception>
        public HtmlString LayoutManager(string id, LayoutManagerModel LayoutManagerModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (LayoutManagerModel == null)
                throw new System.ArgumentNullException("TileManagerModel");

            LayoutManagerModel.ID = id;
            LayoutManagerModel.HtmlAttributes = htmlAttributes;

            return new HtmlString(new LayoutManagerRenderer(this.Helper, LayoutManagerModel).Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.System.ArgumentNullException">
        /// id
        /// or
        /// TileManagerModel
        /// </exception>
        /// <exception cref="System.ArgumentException"></exception>
        public HtmlString LayoutManager(string id, LayoutManagerModel LayoutManagerModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (LayoutManagerModel == null)
                throw new System.ArgumentNullException("TileManagerModel");

            LayoutManagerModel.ID = id;
            LayoutManagerModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;

            return new HtmlString(new LayoutManagerRenderer(this.Helper, LayoutManagerModel).Render());
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igLayoutManager control.
        /// </summary>
        /// <returns>LayoutManager model wrapper</returns>
        public LayoutManagerWrapper LayoutManager()
        {
            return new LayoutManagerWrapper(this.Helper);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igLayoutManager control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>LayoutManager model wrapper</returns>
        public LayoutManagerWrapper LayoutManager(IDictionary<string, object> htmlAttributes)
        {
            return new LayoutManagerWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igLayoutManager control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>LayoutManager model wrapper</returns>
        public LayoutManagerWrapper LayoutManager(object htmlAttributes)
        {
            return new LayoutManagerWrapper(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }

        #endregion
    }
}