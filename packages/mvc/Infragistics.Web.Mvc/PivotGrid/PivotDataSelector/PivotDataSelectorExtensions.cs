using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Container of PivotDataSelector.
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        /// <summary>
        /// Renders the specified pivot data selector model.
        /// </summary>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <returns></returns>
        public MvcHtmlString PivotDataSelector(PivotDataSelectorModel pivotDataSelectorModel)
        {
            if (pivotDataSelectorModel == null)
                throw new ArgumentNullException("pivotDataSelectorModel");

            PivotDataSelectorRenderer renderer = new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified pivot data selector model and html attributes.
        /// </summary>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotDataSelector(PivotDataSelectorModel pivotDataSelectorModel, IDictionary<string, object> htmlAttributes)
        {
            if (pivotDataSelectorModel == null)
                throw new ArgumentNullException("pivotDataSelectorModel");

            pivotDataSelectorModel.HtmlAttributes = htmlAttributes;
            PivotDataSelectorRenderer renderer = new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified pivot data selector model and html attributes.
        /// </summary>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotDataSelector(PivotDataSelectorModel pivotDataSelectorModel, object htmlAttributes)
        {
            if (pivotDataSelectorModel == null)
                throw new ArgumentNullException("pivotDataSelectorModel");

            pivotDataSelectorModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);

            PivotDataSelectorRenderer renderer = new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <returns></returns>
        public MvcHtmlString PivotDataSelector(string id, PivotDataSelectorModel pivotDataSelectorModel)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotDataSelectorModel == null)
                throw new ArgumentNullException("pivotDataSelectorModel");
            pivotDataSelectorModel.ID = id;

            return MvcHtmlString.Create(new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel).Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotDataSelector(string id, PivotDataSelectorModel pivotDataSelectorModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotDataSelectorModel == null)
                throw new ArgumentNullException("pivotDataSelectorModel");
            pivotDataSelectorModel.ID = id;
            pivotDataSelectorModel.HtmlAttributes = htmlAttributes;

            return MvcHtmlString.Create(new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel).Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotDataSelector(string id, PivotDataSelectorModel pivotDataSelectorModel, object htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotDataSelectorModel == null)
                throw new ArgumentNullException("pivotDataSelectorModel");
            pivotDataSelectorModel.ID = id;
            pivotDataSelectorModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);

            return MvcHtmlString.Create(new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel).Render());
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igPivotDataSelector control.
        /// </summary>
        /// <returns>PivotDataSelector model wrapper</returns>
        public PivotDataSelectorWrapper PivotDataSelector()
        {
            return new PivotDataSelectorWrapper(this.Helper);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igPivotDataSelector control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public PivotDataSelectorWrapper PivotDataSelector(IDictionary<string, object> htmlAttributes)
        {
            return new PivotDataSelectorWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igPivotDataSelector control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public PivotDataSelectorWrapper PivotDataSelector(object htmlAttributes)
        {
            return new PivotDataSelectorWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }
    }
}