using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Text;

namespace Infragistics.Web.Mvc
{
	public partial class InfragisticsSuite<TModel>
	{
		/// <summary>
		/// Renders a video player widget with the specified options in the model.
		/// </summary>
		/// <param name="videoPlayerModel">The model containing the options for the widget.</param>
		/// <returns>A HTML div with a script tag bellow it that adds the video player widget to the div.</returns>
		public MvcHtmlString VideoPlayer(VideoPlayerModel videoPlayerModel)
		{
			if (videoPlayerModel == null)
				throw new ArgumentNullException("videoPlayerModel");

			return MvcHtmlString.Create(new VideoPlayerRenderer(this.Helper, videoPlayerModel).Render());
		}

        /// <summary>
        /// Renders a video player widget with the specified options in the model and the specified html attributes.
        /// </summary>
        /// <param name="videoPlayerModel">The video player model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString VideoPlayer(VideoPlayerModel videoPlayerModel, IDictionary<string, object> htmlAttributes)
        {
            if (videoPlayerModel == null)
                throw new ArgumentNullException("videoPlayerModel");

            videoPlayerModel.HtmlAttributes = htmlAttributes;
            return MvcHtmlString.Create(new VideoPlayerRenderer(this.Helper, videoPlayerModel).Render());
        }

        /// <summary>
        /// Renders a video player widget with the specified options in the model and the specified html attributes.
        /// </summary>
        /// <param name="videoPlayerModel">The video player model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString VideoPlayer(VideoPlayerModel videoPlayerModel, object htmlAttributes)
        {
            if (videoPlayerModel == null)
                throw new ArgumentNullException("videoPlayerModel");

            videoPlayerModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
            return MvcHtmlString.Create(new VideoPlayerRenderer(this.Helper, videoPlayerModel).Render());
        }

		/// <summary>
		/// Renders a video player widget with the specified id and options in the model.
		/// </summary>
		/// <param name="id">The id of the div that will be created for the video player widget.</param>
		/// <param name="videoPlayerModel">The model containing the options for the widget.</param>
		/// <returns>A HTML div with a script tag bellow it that adds the video player widget to the div.</returns>
		public MvcHtmlString VideoPlayer(string id, VideoPlayerModel videoPlayerModel)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (videoPlayerModel == null)
				throw new ArgumentNullException("videoPlayerModel");

			videoPlayerModel.ID = id;
			return MvcHtmlString.Create(new VideoPlayerRenderer(this.Helper, videoPlayerModel).Render());
		}

        /// <summary>
        /// Renders a video player widget with the specified id, options in the model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="videoPlayerModel">The video player model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString VideoPlayer(string id, VideoPlayerModel videoPlayerModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (videoPlayerModel == null)
                throw new ArgumentNullException("videoPlayerModel");

            videoPlayerModel.ID = id;
            videoPlayerModel.HtmlAttributes = htmlAttributes;
            return MvcHtmlString.Create(new VideoPlayerRenderer(this.Helper, videoPlayerModel).Render());
        }

        /// <summary>
        /// Renders a video player widget with the specified id, options in the model and html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="videoPlayerModel">The video player model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public MvcHtmlString VideoPlayer(string id, VideoPlayerModel videoPlayerModel, object htmlAttributes)
        {
            if (id == null)
                throw new ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (videoPlayerModel == null)
                throw new ArgumentNullException("videoPlayerModel");

            videoPlayerModel.ID = id;
            videoPlayerModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
            return MvcHtmlString.Create(new VideoPlayerRenderer(this.Helper, videoPlayerModel).Render());
        }

		/// <summary>
		/// Creates a wrapper that can be used to chain a number of methods 
		/// to produce a video player widget with the required options.
		/// </summary>
		/// <returns>A wrapper object for the video player model.</returns>
		public VideoPlayerWrapper VideoPlayer()
		{
			return new VideoPlayerWrapper(this.Helper);
		}

        /// <summary>
        /// Creates a wrapper that can be used to chain a number of methods 
        /// to produce a video player widget with the required options.
        /// The model is being assigned the specified html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public VideoPlayerWrapper VideoPlayer(IDictionary<string, object> htmlAttributes)
        {
            return new VideoPlayerWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper that can be used to chain a number of methods 
        /// to produce a video player widget with the required options.
        /// The model is being assigned the specified html attributes.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public VideoPlayerWrapper VideoPlayer(object htmlAttributes)
        {
            return new VideoPlayerWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }
	}
}