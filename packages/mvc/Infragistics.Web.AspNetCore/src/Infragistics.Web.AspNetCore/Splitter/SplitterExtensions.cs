using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// HTML Helper extension methods for the igSplitter control
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        #region IGSplitter Extensions

        /// <summary>
        /// Renders the specified splitter model.
        /// </summary>
        /// <param name="splitterModel">The splitter model.</param>
        /// <returns></returns>
        public HtmlString Splitter(SplitterModel splitterModel)
        {
            if (splitterModel == null)
                throw new System.ArgumentNullException("splitterModel");

            SplitterRenderer renderer = new SplitterRenderer(this.Helper, splitterModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the splitter with the specified splitter model and html attributes.
        /// </summary>
        /// <param name="splitterModel">The splitter model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString Splitter(SplitterModel splitterModel, IDictionary<string, object> htmlAttributes)
        {
            if (splitterModel == null)
                throw new System.ArgumentNullException("splitterModel");

            splitterModel.HtmlAttributes = htmlAttributes;
            SplitterRenderer renderer = new SplitterRenderer(this.Helper, splitterModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the splitter with the specified splitter model and html attributes.
        /// </summary>
        /// <param name="splitterModel">The splitter model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString Splitter(SplitterModel splitterModel, object htmlAttributes)
        {
            if (splitterModel == null)
                throw new System.ArgumentNullException("splitterModel");

            splitterModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;

            SplitterRenderer renderer = new SplitterRenderer(this.Helper, splitterModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the splitter with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="splitterModel">The splitter model.</param>
        /// <returns></returns>
        public HtmlString Splitter(string id, SplitterModel splitterModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (splitterModel == null)
                throw new System.ArgumentNullException("splitterModel");
            splitterModel.ID = id;

            return new HtmlString(new SplitterRenderer(this.Helper, splitterModel).Render());
        }

        /// <summary>
        /// Renders the splitter with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="splitterModel">The splitter model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString Splitter(string id, SplitterModel splitterModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (splitterModel == null)
                throw new System.ArgumentNullException("splitterModel");
            splitterModel.ID = id;
            splitterModel.HtmlAttributes = htmlAttributes;

            return new HtmlString(new SplitterRenderer(this.Helper, splitterModel).Render());
        }

        /// <summary>
        /// Renders the splitter with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="splitterModel">The splitter model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString Splitter(string id, SplitterModel splitterModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (splitterModel == null)
                throw new System.ArgumentNullException("splitterModel");
            splitterModel.ID = id;
            splitterModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;

            return new HtmlString(new SplitterRenderer(this.Helper, splitterModel).Render());
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igSplitter control.
        /// </summary>
        /// <returns>Splitter model wrapper</returns>
        public SplitterWrapper Splitter()
        {
            return new SplitterWrapper(this.Helper);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igSplitter control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public SplitterWrapper Splitter(IDictionary<string, object> htmlAttributes)
        {
            return new SplitterWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igSplitter control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public SplitterWrapper Splitter(object htmlAttributes)
        {
            return new SplitterWrapper(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }
        #endregion
    }
}