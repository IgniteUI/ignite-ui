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
    /// Container of PivotGrid.
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        /// <summary>
        /// Renders the specified pivot grid model.
        /// </summary>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <returns></returns>
        public MvcHtmlString PivotGrid(PivotGridModel pivotGridModel)
        {
            if (pivotGridModel == null)
                throw new ArgumentNullException("pivotGridModel");

            PivotGridRenderer renderer = new PivotGridRenderer(this.Helper, pivotGridModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified pivot grid model and html attributes.
        /// </summary>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotGrid(PivotGridModel pivotGridModel, IDictionary<string, object> htmlAttributes)
        {
            if (pivotGridModel == null)
                throw new ArgumentNullException("pivotGridModel");

            pivotGridModel.HtmlAttributes = htmlAttributes;
            PivotGridRenderer renderer = new PivotGridRenderer(this.Helper, pivotGridModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified pivot grid model and html attributes.
        /// </summary>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotGrid(PivotGridModel pivotGridModel, object htmlAttributes)
        {
            if (pivotGridModel == null)
                throw new ArgumentNullException("pivotGridModel");

            pivotGridModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);

            PivotGridRenderer renderer = new PivotGridRenderer(this.Helper, pivotGridModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <returns></returns>
        public MvcHtmlString PivotGrid(string id, PivotGridModel pivotGridModel)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotGridModel == null)
                throw new ArgumentNullException("pivotGridModel");
            pivotGridModel.ID = id;

            return MvcHtmlString.Create(new PivotGridRenderer(this.Helper, pivotGridModel).Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotGrid(string id, PivotGridModel pivotGridModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotGridModel == null)
                throw new ArgumentNullException("pivotGridModel");
            pivotGridModel.ID = id;
            pivotGridModel.HtmlAttributes = htmlAttributes;

            return MvcHtmlString.Create(new PivotGridRenderer(this.Helper, pivotGridModel).Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotGrid(string id, PivotGridModel pivotGridModel, object htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotGridModel == null)
                throw new ArgumentNullException("pivotGridModel");
            pivotGridModel.ID = id;
            pivotGridModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);

            return MvcHtmlString.Create(new PivotGridRenderer(this.Helper, pivotGridModel).Render());
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igPivotGrid control.
        /// </summary>
        /// <returns>PivotGrid model wrapper</returns>
        public PivotGridWrapper PivotGrid()
        {
            return new PivotGridWrapper(this.Helper);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igPivotGrid control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public PivotGridWrapper PivotGrid(IDictionary<string, object> htmlAttributes)
        {
            return new PivotGridWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igPivotGrid control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public PivotGridWrapper PivotGrid(object htmlAttributes)
        {
            return new PivotGridWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }
    }
}