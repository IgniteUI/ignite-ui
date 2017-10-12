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
    /// Container of PivotDataSelector.
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        /// <summary>
        /// Renders the specified pivot data selector model.
        /// </summary>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <returns></returns>
        public HtmlString PivotDataSelector(PivotDataSelectorModel pivotDataSelectorModel)
        {
            if (pivotDataSelectorModel == null)
                throw new System.ArgumentNullException("pivotDataSelectorModel");

            PivotDataSelectorRenderer renderer = new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified pivot data selector model and html attributes.
        /// </summary>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString PivotDataSelector(PivotDataSelectorModel pivotDataSelectorModel, IDictionary<string, object> htmlAttributes)
        {
            if (pivotDataSelectorModel == null)
                throw new System.ArgumentNullException("pivotDataSelectorModel");

            pivotDataSelectorModel.HtmlAttributes = htmlAttributes;
            PivotDataSelectorRenderer renderer = new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified pivot data selector model and html attributes.
        /// </summary>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString PivotDataSelector(PivotDataSelectorModel pivotDataSelectorModel, object htmlAttributes)
        {
            if (pivotDataSelectorModel == null)
                throw new System.ArgumentNullException("pivotDataSelectorModel");

            pivotDataSelectorModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;

            PivotDataSelectorRenderer renderer = new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <returns></returns>
        public HtmlString PivotDataSelector(string id, PivotDataSelectorModel pivotDataSelectorModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotDataSelectorModel == null)
                throw new System.ArgumentNullException("pivotDataSelectorModel");
            pivotDataSelectorModel.ID = id;

            return new HtmlString(new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel).Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString PivotDataSelector(string id, PivotDataSelectorModel pivotDataSelectorModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotDataSelectorModel == null)
                throw new System.ArgumentNullException("pivotDataSelectorModel");
            pivotDataSelectorModel.ID = id;
            pivotDataSelectorModel.HtmlAttributes = htmlAttributes;

            return new HtmlString(new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel).Render());
        }

        /// <summary>
        /// Renders the pivot data selector with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotDataSelectorModel">The pivot data selector model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString PivotDataSelector(string id, PivotDataSelectorModel pivotDataSelectorModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotDataSelectorModel == null)
                throw new System.ArgumentNullException("pivotDataSelectorModel");
            pivotDataSelectorModel.ID = id;
            pivotDataSelectorModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;

            return new HtmlString(new PivotDataSelectorRenderer(this.Helper, pivotDataSelectorModel).Render());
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
            return new PivotDataSelectorWrapper(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }
    }
}