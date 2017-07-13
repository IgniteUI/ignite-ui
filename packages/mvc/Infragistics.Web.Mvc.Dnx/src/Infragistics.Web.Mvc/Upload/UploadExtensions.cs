using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
	public partial class InfragisticsSuite<TModel>
	{
		/// <summary>
		/// Renders a upload widget with the specified id and options in the model.
		/// </summary>
		/// <param name="uploadModel">The model containing the options for the widget.</param>
		/// <returns>A HTML div with a script tag bellow it that adds the upload widget to the div.</returns>
		public HtmlString Upload(UploadModel uploadModel)
		{
			if (uploadModel == null)
				throw new System.ArgumentNullException("uploadModel");

			return new HtmlString(new UploadRenderer(this.Helper, uploadModel).Render());
		}

		/// <summary>
		/// Renders a upload widget with the specified id and options in the model.
		/// </summary>
		/// <param name="id">The id of the div that will be created for the upload widget.</param>
		/// <param name="uploadModel">The model containing the options for the widget.</param>
		/// <returns>A HTML div with a script tag bellow it that adds the upload widget to the div.</returns>
		public HtmlString Upload(string id, UploadModel uploadModel)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (uploadModel == null)
				throw new System.ArgumentNullException("uploadModel");

			uploadModel.ID = id;
			return new HtmlString(new UploadRenderer(this.Helper, uploadModel).Render());
		}

		/// <summary>
		/// Creates a wrapper that can be used to chain a number of methods 
		/// to produce a upload widget with the required options.
		/// </summary>
		/// <returns>A wrapper object for the upload model.</returns>
		public UploadWrapper Upload()
		{
			return new UploadWrapper(this.Helper);
		}

        /// <summary>
        /// Renders an upload widget with the specified options in the model and html attributes
        /// </summary>
        /// <param name="uploadModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Upload(UploadModel uploadModel, IDictionary<string, object> htmlAttributes)
        {
            if (uploadModel == null)
                throw new System.ArgumentNullException("uploadModel");

            uploadModel.HtmlAttributes = htmlAttributes;
            UploadRenderer renderer = new UploadRenderer(this.Helper, uploadModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders an upload widget with the specified options in the model and html attributes
        /// </summary>
        /// <param name="uploadModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Upload(UploadModel uploadModel, object htmlAttributes)
        {
            if (uploadModel == null)
                throw new System.ArgumentNullException("treeModel");

            uploadModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            UploadRenderer renderer = new UploadRenderer(this.Helper, uploadModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders an upload widget with the specified id, options in the model and html attributes
        /// </summary>
        /// <param name="id"></param>
        /// <param name="uploadModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Upload(string id, UploadModel uploadModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (uploadModel == null)
                throw new System.ArgumentNullException("uploadModel");

            uploadModel.ID = id;
            uploadModel.HtmlAttributes = htmlAttributes;
            UploadRenderer renderer = new UploadRenderer(this.Helper, uploadModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders an upload widget with the specified id, options in the model and html attributes
        /// </summary>
        /// <param name="id"></param>
        /// <param name="uploadModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Upload(string id, UploadModel uploadModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (uploadModel == null)
                throw new System.ArgumentNullException("uploadModel");

            uploadModel.ID = id;
            uploadModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            UploadRenderer renderer = new UploadRenderer(this.Helper, uploadModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igUpload control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public UploadWrapper Upload(IDictionary<string, object> htmlAttributes)
        {
            return new UploadWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igUpload control and sets its html attributes.
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public UploadWrapper Upload(object htmlAttributes)
        {
            return new UploadWrapper(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }
	}
}