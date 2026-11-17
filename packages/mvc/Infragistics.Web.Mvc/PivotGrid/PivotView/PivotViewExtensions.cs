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
    /// Container of PivotView.
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        /// <summary>
        /// Renders the specified pivot view model.
        /// </summary>
        /// <param name="pivotViewModel">The pivot view model.</param>
        /// <returns></returns>
        public MvcHtmlString PivotView(PivotViewModel pivotViewModel)
        {
            if (pivotViewModel == null)
                throw new ArgumentNullException("pivotViewModel");

            PivotViewRenderer renderer = new PivotViewRenderer(this.Helper, pivotViewModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot view with the specified pivot view model and html attributes.
        /// </summary>
        /// <param name="pivotViewModel">The pivot view model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotView(PivotViewModel pivotViewModel, IDictionary<string, object> htmlAttributes)
        {
            if (pivotViewModel == null)
                throw new ArgumentNullException("pivotViewModel");

            pivotViewModel.HtmlAttributes = htmlAttributes;
            PivotViewRenderer renderer = new PivotViewRenderer(this.Helper, pivotViewModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot view with the specified pivot view model and html attributes.
        /// </summary>
        /// <param name="pivotViewModel">The pivot view model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotView(PivotViewModel pivotViewModel, object htmlAttributes)
        {
            if (pivotViewModel == null)
                throw new ArgumentNullException("pivotViewModel");

            pivotViewModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);

            PivotViewRenderer renderer = new PivotViewRenderer(this.Helper, pivotViewModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Renders the pivot view with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotViewModel">The pivot view model.</param>
        /// <returns></returns>
        public MvcHtmlString PivotView(string id, PivotViewModel pivotViewModel)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotViewModel == null)
                throw new ArgumentNullException("pivotViewModel");
            pivotViewModel.ID = id;

            return MvcHtmlString.Create(new PivotViewRenderer(this.Helper, pivotViewModel).Render());
        }

        /// <summary>
        /// Renders the pivot view with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotViewModel">The pivot view model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotView(string id, PivotViewModel pivotViewModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotViewModel == null)
                throw new ArgumentNullException("pivotViewModel");
            pivotViewModel.ID = id;
            pivotViewModel.HtmlAttributes = htmlAttributes;

            return MvcHtmlString.Create(new PivotViewRenderer(this.Helper, pivotViewModel).Render());
        }

        /// <summary>
        /// Renders the pivot view with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="pivotViewModel">The pivot view model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString PivotView(string id, PivotViewModel pivotViewModel, object htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (pivotViewModel == null)
                throw new ArgumentNullException("pivotViewModel");
            pivotViewModel.ID = id;
            pivotViewModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);

            return MvcHtmlString.Create(new PivotViewRenderer(this.Helper, pivotViewModel).Render());
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igPivotView control.
        /// </summary>
        /// <returns>PivotView model wrapper</returns>
        public PivotViewWrapper PivotView()
        {
            return new PivotViewWrapper(this.Helper);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igPivotView control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public PivotViewWrapper PivotView(IDictionary<string, object> htmlAttributes)
        {
            return new PivotViewWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igPivotView control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public PivotViewWrapper PivotView(object htmlAttributes)
        {
            return new PivotViewWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }
    }
}