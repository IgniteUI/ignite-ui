using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    #region InfragisticsSuite
    /// <summary>
    /// HTML Helper extension methods for the igPopover control
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        #region IGPopover Extensions
        /// <summary>
        /// Renders the specified popover model.
        /// </summary>
        /// <param name="popoverModel">The popover model.</param>
        /// <returns></returns>
        public HtmlString Popover(PopoverModel popoverModel)
        {
            if (popoverModel == null)
                throw new System.ArgumentNullException("popoverModel");

            PopoverRenderer renderer = new PopoverRenderer(this.Helper, popoverModel);
            return new HtmlString(renderer.Render());
        }
        /// <summary>
        /// Renders the popover with the specified popover model and html attributes.
        /// </summary>
        /// <param name="popoverModel">The popover model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString Popover(PopoverModel popoverModel, IDictionary<string, object> htmlAttributes)
        {
            if (popoverModel == null)
                throw new System.ArgumentNullException("popoverModel");

            popoverModel.HtmlAttributes = htmlAttributes;
            PopoverRenderer renderer = new PopoverRenderer(this.Helper, popoverModel);
            return new HtmlString(renderer.Render());
        }
        /// <summary>
        /// Renders the popover with the specified popover model and html attributes.
        /// </summary>
        /// <param name="popoverModel">The popover model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString Popover(PopoverModel popoverModel, object htmlAttributes)
        {
            if (popoverModel == null)
                throw new System.ArgumentNullException("popoverModel");

            popoverModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;

            PopoverRenderer renderer = new PopoverRenderer(this.Helper, popoverModel);
            return new HtmlString(renderer.Render());
        }
        /// <summary>
        /// Renders the popover with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="popoverModel">The popover model.</param>
        /// <returns></returns>
        public HtmlString Popover(string id, PopoverModel popoverModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (popoverModel == null)
                throw new System.ArgumentNullException("popoverModel");
            popoverModel.ID = id;
            return new HtmlString(new PopoverRenderer(this.Helper, popoverModel).Render());
        }
        /// <summary>
        /// Renders the popover with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="popoverModel">The popover model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString Popover(string id, PopoverModel popoverModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (popoverModel == null)
                throw new System.ArgumentNullException("popoverModel");
            popoverModel.ID = id;
            popoverModel.HtmlAttributes = htmlAttributes;
            return new HtmlString(new PopoverRenderer(this.Helper, popoverModel).Render());
        }
        /// <summary>
        /// Renders the popover with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="popoverModel">The popover model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString Popover(string id, PopoverModel popoverModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (popoverModel == null)
                throw new System.ArgumentNullException("popoverModel");
            popoverModel.ID = id;
            popoverModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return new HtmlString(new PopoverRenderer(this.Helper, popoverModel).Render());
        }
        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igpopover control.
        /// </summary>
        /// <returns>popover model wrapper</returns>
        public PopoverWrapper Popover()
        {
            return new PopoverWrapper(this.Helper);
        }
        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igpopover control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public PopoverWrapper Popover(IDictionary<string, object> htmlAttributes)
        {
            return new PopoverWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }
        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igpopover control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public PopoverWrapper Popover(object htmlAttributes)
        {
            return new PopoverWrapper(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }
        #endregion
    }
    #endregion //InfragisticsSuite
}