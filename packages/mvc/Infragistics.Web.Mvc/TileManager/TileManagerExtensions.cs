using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// HTML Helper extension methods for the igTileManager control
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        #region igTileManager Extensions

        /// <summary>
        /// Renders the specified TileManager model.
        /// </summary>
        /// <param name="TileManagerModel">The TileManager model.</param>
        /// <returns></returns>
        public MvcHtmlString TileManager(TileManagerModel TileManagerModel)
        {
            if (TileManagerModel == null)
                throw new ArgumentNullException("TileManagerModel");

            TileManagerModel.DataBind();
            TileManagerRenderer renderer = new TileManagerRenderer(this.Helper, TileManagerModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the TileManager with the specified TileManager model and html attributes.
        /// </summary>
        /// <param name="TileManagerModel">The TileManager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString TileManager(TileManagerModel TileManagerModel, IDictionary<string, object> htmlAttributes)
        {
            if (TileManagerModel == null)
                throw new ArgumentNullException("TileManagerModel");

            TileManagerModel.HtmlAttributes = htmlAttributes;
            TileManagerModel.DataBind();
            TileManagerRenderer renderer = new TileManagerRenderer(this.Helper, TileManagerModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the TileManager with the specified TileManager model and html attributes.
        /// </summary>
        /// <param name="TileManagerModel">The TileManager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString TileManager(TileManagerModel TileManagerModel, object htmlAttributes)
        {
            if (TileManagerModel == null)
                throw new ArgumentNullException("TileManagerModel");

            TileManagerModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
            TileManagerModel.DataBind();
            TileManagerRenderer renderer = new TileManagerRenderer(this.Helper, TileManagerModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the TileManager with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="TileManagerModel">The TileManager model.</param>
        /// <returns></returns>
        public MvcHtmlString TileManager(string id, TileManagerModel TileManagerModel)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (TileManagerModel == null)
                throw new ArgumentNullException("TileManagerModel");
            TileManagerModel.ID = id;
            TileManagerModel.DataBind();

            return MvcHtmlString.Create(new TileManagerRenderer(this.Helper, TileManagerModel).Render());
        }

        /// <summary>
        /// Renders the TileManager with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="TileManagerModel">The TileManager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString TileManager(string id, TileManagerModel TileManagerModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (TileManagerModel == null)
                throw new ArgumentNullException("TileManagerModel");
            TileManagerModel.ID = id;
            TileManagerModel.HtmlAttributes = htmlAttributes;
            TileManagerModel.DataBind();

            return MvcHtmlString.Create(new TileManagerRenderer(this.Helper, TileManagerModel).Render());
        }

        /// <summary>
        /// Renders the TileManager with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="TileManagerModel">The TileManager model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString TileManager(string id, TileManagerModel TileManagerModel, object htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (TileManagerModel == null)
                throw new ArgumentNullException("TileManagerModel");
            TileManagerModel.ID = id;
            TileManagerModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
            TileManagerModel.DataBind();

            return MvcHtmlString.Create(new TileManagerRenderer(this.Helper, TileManagerModel).Render());
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTileManager control.
        /// </summary>
        /// <returns>TileManager model wrapper</returns>
        public TileManagerWrapper TileManager()
        {
            return new TileManagerWrapper(this.Helper);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTileManager control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public TileManagerWrapper TileManager(IDictionary<string, object> htmlAttributes)
        {
            return new TileManagerWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTileManager control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public TileManagerWrapper TileManager(object htmlAttributes)
        {
            return new TileManagerWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTileManager control with a specified data model.
        /// </summary>
        /// <param name="model">The data model.</param>
        /// <returns>TileManager model wrapper</returns>
        public TileManagerWrapper TileManager(IQueryable model)
        {
            return new TileManagerWrapper(this.Helper).DataSource(model);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTileManager control with a specified data model.
        /// </summary>
        /// <param name="model">The model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public TileManagerWrapper TileManager(IQueryable model, IDictionary<string, object> htmlAttributes)
        {
            return new TileManagerWrapper(this.Helper).HtmlAttributes(htmlAttributes).DataSource(model);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTileManager control with a specified data model.
        /// </summary>
        /// <param name="model">The model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public TileManagerWrapper TileManager(IQueryable model, object htmlAttributes)
        {
            return new TileManagerWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes)).DataSource(model);
        }

        #endregion
    }
}