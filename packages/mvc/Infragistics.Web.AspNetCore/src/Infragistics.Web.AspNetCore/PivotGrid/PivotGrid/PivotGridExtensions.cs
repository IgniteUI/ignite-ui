using System;
using Microsoft.AspNetCore.Mvc;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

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
        public HtmlString PivotGrid(PivotGridModel pivotGridModel)
        {
            if (pivotGridModel == null)
                throw new System.ArgumentNullException("pivotGridModel");

            PivotGridRenderer renderer = new PivotGridRenderer(this.Helper, pivotGridModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified pivot grid model and html attributes.
        /// </summary>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString PivotGrid(PivotGridModel pivotGridModel, IDictionary<string, object> htmlAttributes)
        {
            if (pivotGridModel == null)
                throw new System.ArgumentNullException("pivotGridModel");

            pivotGridModel.HtmlAttributes = htmlAttributes;
            PivotGridRenderer renderer = new PivotGridRenderer(this.Helper, pivotGridModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified pivot grid model and html attributes.
        /// </summary>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString PivotGrid(PivotGridModel pivotGridModel, object htmlAttributes)
        {
            if (pivotGridModel == null)
                throw new System.ArgumentNullException("pivotGridModel");

            pivotGridModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;

            PivotGridRenderer renderer = new PivotGridRenderer(this.Helper, pivotGridModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <returns></returns>
        public HtmlString PivotGrid(string id, PivotGridModel pivotGridModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotGridModel == null)
                throw new System.ArgumentNullException("pivotGridModel");
            pivotGridModel.ID = id;

            return new HtmlString(new PivotGridRenderer(this.Helper, pivotGridModel).Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString PivotGrid(string id, PivotGridModel pivotGridModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotGridModel == null)
                throw new System.ArgumentNullException("pivotGridModel");
            pivotGridModel.ID = id;
            pivotGridModel.HtmlAttributes = htmlAttributes;

            return new HtmlString(new PivotGridRenderer(this.Helper, pivotGridModel).Render());
        }

        /// <summary>
        /// Renders the pivot grid with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotGridModel">The pivot grid model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString PivotGrid(string id, PivotGridModel pivotGridModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotGridModel == null)
                throw new System.ArgumentNullException("pivotGridModel");
            pivotGridModel.ID = id;
            pivotGridModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;

            return new HtmlString(new PivotGridRenderer(this.Helper, pivotGridModel).Render());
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
            return new PivotGridWrapper(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }
    }
}