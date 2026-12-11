using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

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
        /// <exception cref="System.ArgumentNullException">LayoutManagerModel</exception>
        public MvcHtmlString LayoutManager(LayoutManagerModel LayoutManagerModel)
        {
            if (LayoutManagerModel == null)
                throw new ArgumentNullException("LayoutManagerModel");

            LayoutManagerRenderer renderer = new LayoutManagerRenderer(this.Helper, LayoutManagerModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified LayoutManager model and html attributes.
        /// </summary>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.ArgumentNullException">LayoutManagerModel</exception>
        public MvcHtmlString LayoutManager(LayoutManagerModel LayoutManagerModel, IDictionary<string, object> htmlAttributes)
        {
            if (LayoutManagerModel == null)
                throw new ArgumentNullException("LayoutManagerModel");

            LayoutManagerModel.HtmlAttributes = htmlAttributes;
            LayoutManagerRenderer renderer = new LayoutManagerRenderer(this.Helper, LayoutManagerModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified LayoutManager model and html attributes.
        /// </summary>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.ArgumentNullException">LayoutManagerModel</exception>
        public MvcHtmlString LayoutManager(LayoutManagerModel LayoutManagerModel, object htmlAttributes)
        {
            if (LayoutManagerModel == null)
                throw new ArgumentNullException("LayoutManagerModel");

            LayoutManagerModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
            LayoutManagerRenderer renderer = new LayoutManagerRenderer(this.Helper, LayoutManagerModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.ArgumentNullException">
        /// id
        /// or
        /// TileManagerModel
        /// </exception>
        /// <exception cref="System.ArgumentException"></exception>
        public MvcHtmlString LayoutManager(string id, LayoutManagerModel LayoutManagerModel)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (LayoutManagerModel == null)
                throw new ArgumentNullException("TileManagerModel");

            LayoutManagerModel.ID = id;

            return MvcHtmlString.Create(new LayoutManagerRenderer(this.Helper, LayoutManagerModel).Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.ArgumentNullException">
        /// id
        /// or
        /// TileManagerModel
        /// </exception>
        /// <exception cref="System.ArgumentException"></exception>
        public MvcHtmlString LayoutManager(string id, LayoutManagerModel LayoutManagerModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (LayoutManagerModel == null)
                throw new ArgumentNullException("TileManagerModel");

            LayoutManagerModel.ID = id;
            LayoutManagerModel.HtmlAttributes = htmlAttributes;

            return MvcHtmlString.Create(new LayoutManagerRenderer(this.Helper, LayoutManagerModel).Render());
        }

        /// <summary>
        /// Renders the LayoutManager with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="LayoutManagerModel">The layout manager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>HTML encoded string</returns>
        /// <exception cref="System.ArgumentNullException">
        /// id
        /// or
        /// TileManagerModel
        /// </exception>
        /// <exception cref="System.ArgumentException"></exception>
        public MvcHtmlString LayoutManager(string id, LayoutManagerModel LayoutManagerModel, object htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (LayoutManagerModel == null)
                throw new ArgumentNullException("TileManagerModel");

            LayoutManagerModel.ID = id;
            LayoutManagerModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);

            return MvcHtmlString.Create(new LayoutManagerRenderer(this.Helper, LayoutManagerModel).Render());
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
            return new LayoutManagerWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }

        #endregion
    }
}