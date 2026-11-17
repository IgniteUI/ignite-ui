using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    #region InfragisticsSuite
    /// <summary>
    /// HTML Helper extension methods for the igNotifier control
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        #region igNotifier Extensions
        /// <summary>
        /// Renders the specified notifier model.
        /// </summary>
        /// <param name="notifierModel">The notifier model.</param>
        /// <returns></returns>
        public MvcHtmlString Notifier(NotifierModel notifierModel)
        {
            if (notifierModel == null)
                throw new ArgumentNullException("notifierModel");

            NotifierRenderer renderer = new NotifierRenderer(this.Helper, notifierModel);
            return MvcHtmlString.Create(renderer.Render());
        }
        /// <summary>
        /// Renders the notifier with the specified notifier model and html attributes.
        /// </summary>
        /// <param name="notifierModel">The notifier model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString Notifier(NotifierModel notifierModel, IDictionary<string, object> htmlAttributes)
        {
            if (notifierModel == null)
                throw new ArgumentNullException("notifierModel");

            notifierModel.HtmlAttributes = htmlAttributes;
            NotifierRenderer renderer = new NotifierRenderer(this.Helper, notifierModel);
            return MvcHtmlString.Create(renderer.Render());
        }
        /// <summary>
        /// Renders the notifier with the specified notifier model and html attributes.
        /// </summary>
        /// <param name="notifierModel">The notifier model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString Notifier(NotifierModel notifierModel, object htmlAttributes)
        {
            if (notifierModel == null)
                throw new ArgumentNullException("notifierModel");

            notifierModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);

            NotifierRenderer renderer = new NotifierRenderer(this.Helper, notifierModel);
            return MvcHtmlString.Create(renderer.Render());
        }
        /// <summary>
        /// Renders the notifier with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="notifierModel">The notifier model.</param>
        /// <returns></returns>
        public MvcHtmlString Notifier(string id, NotifierModel notifierModel)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (notifierModel == null)
                throw new ArgumentNullException("notifierModel");
            notifierModel.ID = id;
            return MvcHtmlString.Create(new NotifierRenderer(this.Helper, notifierModel).Render());
        }
        /// <summary>
        /// Renders the notifier with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="notifierModel">The notifier model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString Notifier(string id, NotifierModel notifierModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (notifierModel == null)
                throw new ArgumentNullException("notifierModel");
            notifierModel.ID = id;
            notifierModel.HtmlAttributes = htmlAttributes;
            return MvcHtmlString.Create(new NotifierRenderer(this.Helper, notifierModel).Render());
        }
        /// <summary>
        /// Renders the notifier with the specified id, model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="notifierModel">The notifier model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString Notifier(string id, NotifierModel notifierModel, object htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (notifierModel == null)
                throw new ArgumentNullException("notifierModel");
            notifierModel.ID = id;
            notifierModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
            return MvcHtmlString.Create(new NotifierRenderer(this.Helper, notifierModel).Render());
        }
        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igNotifier control.
        /// </summary>
        /// <returns>notifier model wrapper</returns>
        public NotifierWrapper Notifier()
        {
            return new NotifierWrapper(this.Helper);
        }
        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igNotifier control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public NotifierWrapper Notifier(IDictionary<string, object> htmlAttributes)
        {
            return new NotifierWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }
        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igNotifier control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public NotifierWrapper Notifier(object htmlAttributes)
        {
            return new NotifierWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }
        #endregion
    }
    #endregion //InfragisticsSuite
}