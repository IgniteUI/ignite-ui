using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// HTML Helper extension methods for the igTree control
    /// </summary>
    /// <typeparam name="TModel">The type of the model.</typeparam>
    public partial class InfragisticsSuite<TModel>
    {
        #region IGTree Extensions

        /// <summary>
        /// Renders the specified tree model.
        /// </summary>
        /// <param name="treeModel">The tree model.</param>
        /// <returns></returns>
        public MvcHtmlString Tree(TreeModel treeModel)
        {
            if (treeModel == null)
                throw new ArgumentNullException("treeModel");

            treeModel.DataBind();
            TreeRenderer renderer = new TreeRenderer(this.Helper, treeModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the tree with the specified tree model and html attributes.
        /// </summary>
        /// <param name="treeModel">The tree model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString Tree(TreeModel treeModel, IDictionary<string, object> htmlAttributes)
        {
            if (treeModel == null)
                throw new ArgumentNullException("treeModel");

            treeModel.HtmlAttributes = htmlAttributes;
            treeModel.DataBind();
            TreeRenderer renderer = new TreeRenderer(this.Helper, treeModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the tree with the specified tree model and html attributes.
        /// </summary>
        /// <param name="treeModel">The tree model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString Tree(TreeModel treeModel, object htmlAttributes)
        {
            if (treeModel == null)
                throw new ArgumentNullException("treeModel");

            treeModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
            treeModel.DataBind();
            TreeRenderer renderer = new TreeRenderer(this.Helper, treeModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the tree with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="treeModel">The tree model.</param>
        /// <returns></returns>
        public MvcHtmlString Tree(string id, TreeModel treeModel)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (treeModel == null)
                throw new ArgumentNullException("treeModel");
            treeModel.ID = id;
            treeModel.DataBind();

            return MvcHtmlString.Create(new TreeRenderer(this.Helper, treeModel).Render());
        }

        /// <summary>
        /// Renders the tree with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="treeModel">The tree model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString Tree(string id, TreeModel treeModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (treeModel == null)
                throw new ArgumentNullException("treeModel");
            treeModel.ID = id;
            treeModel.HtmlAttributes = htmlAttributes;
            treeModel.DataBind();

            return MvcHtmlString.Create(new TreeRenderer(this.Helper, treeModel).Render());
        }

        /// <summary>
        /// Renders the tree with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="treeModel">The tree model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString Tree(string id, TreeModel treeModel, object htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (treeModel == null)
                throw new ArgumentNullException("treeModel");
            treeModel.ID = id;
            treeModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
            treeModel.DataBind();

            return MvcHtmlString.Create(new TreeRenderer(this.Helper, treeModel).Render());
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTree control.
        /// </summary>
        /// <returns>Tree model wrapper</returns>
        public TreeWrapper Tree()
        {
            return new TreeWrapper(this.Helper);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTree control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public TreeWrapper Tree(IDictionary<string, object> htmlAttributes)
        {
            return new TreeWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTree control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public TreeWrapper Tree(object htmlAttributes)
        {
            return new TreeWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTree control with a specified data model.
        /// </summary>
        /// <param name="model">The data model.</param>
        /// <returns>Tree model wrapper</returns>
        public TreeWrapper Tree(IQueryable model)
        {
            return new TreeWrapper(this.Helper).DataSource(model);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTree control with a specified data model.
        /// </summary>
        /// <param name="model">The model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public TreeWrapper Tree(IQueryable model, IDictionary<string, object> htmlAttributes)
        {
            return new TreeWrapper(this.Helper).HtmlAttributes(htmlAttributes).DataSource(model);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igTree control with a specified data model.
        /// </summary>
        /// <param name="model">The model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public TreeWrapper Tree(IQueryable model, object htmlAttributes)
        {
            return new TreeWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes)).DataSource(model);
        }

        #endregion
    }
}