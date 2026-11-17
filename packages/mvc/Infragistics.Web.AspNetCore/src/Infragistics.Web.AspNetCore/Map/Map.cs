using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Wrapper for <see cref="MapModel"/> model
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <remarks></remarks>
    public partial class Map<T>
        : SeriesViewer<T, MapModel, Map<T>>
        where T : class
    {
        #region Members

        IHtmlHelper _helper;

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="T:Map"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public Map(IHtmlHelper helper)
            : base()
        {
            this._helper = helper;
        }

        #endregion

        #region Setters (for Chaining)

        /// <summary>
        /// Sets the map model ID.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <returns>self</returns>
        public Map<T> ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// <see cref="MapModel.LocalSchemaTransform"/>
        /// </summary>
        /// <param name="localSchemaTransform"></param>
        /// <returns></returns>
        public Map<T> LocalSchemaTransform(bool localSchemaTransform)
        {
            this.Model.LocalSchemaTransform = localSchemaTransform;
            return this;
        }

        /// <summary>
        /// Sets the map model <see cref="MapModel.Width"/>.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public Map<T> Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the map model <see cref="MapModel.Height"/>.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public Map<T> Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Performs databinding for the data map model <see cref="MapModel.DataBind()"/>.
        /// </summary>
        /// <returns>self</returns>
        public Map<T> DataBind()
        {
            this.Model.DataBind();
            return this;
        }


        /// <summary>
        /// Builds series for the map.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public Map<T> Series(Action<MapSeriesBuilder<T>> builder)
        {
            MapSeriesBuilder<T> b = new MapSeriesBuilder<T>();
            builder(b);
            Model.Series = b.Series;
            return this;
        }

        /// <summary>
        /// Builds background content of the map.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public Map<T> BackgroundContent(Action<BackgroundContentBuilder> builder)
        {
            BackgroundContentBuilder b = new BackgroundContentBuilder();
            //  The null check here allows the background content to be set to null
            //  with the MVC syntax with a call like BackgroundContent(null)
            if(builder != null)
                builder(b);
            Model.BackgroundContent = b.BackgroundContent;
            return this;
        }

        /// <summary>
        /// Sets the map model <see cref="MapModel.DataSourceUrl"/>.
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public Map<T> DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this;
        }

        /// <summary>
        /// Sets the map model <see cref="MapModel.DataSourceType"/>.
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public Map<T> DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return this;
        }

        /// <summary>
        /// Sets the map model <see cref="MapModel.ResponseDataKey"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public Map<T> ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this;
        }

        /// <summary>
        /// Sets the map model <see cref="MapModel.ResponseDataType"/>.
        /// </summary>
        /// <param name="responseDataType">Type of the response data.</param>
        /// <returns>self</returns>
        public Map<T> ResponseDataType(string responseDataType)
        {
            this.Model.ResponseDataType = responseDataType;
            return this;
        }

        /// <summary>
        /// Sets the map model <see cref="MapModel.OverviewPlusDetailPaneBackgroundImageUri"/>.
        /// </summary>
        /// <param name="overviewPlusDetailPaneBackgroundImageUri">The background image uri use in the overview detail pane.</param>
        /// <returns>self</returns>
        public new Map<T> OverviewPlusDetailPaneBackgroundImageUri(string overviewPlusDetailPaneBackgroundImageUri)
        {
            this.Model.OverviewPlusDetailPaneBackgroundImageUri = overviewPlusDetailPaneBackgroundImageUri;
            return this;
        }

        /// <summary>
        /// Sets the map model <see cref="MapModel.CrosshairPoint"/>.
        /// </summary>
        /// <param name="x">The x coordinate.</param>
        /// <param name="y">The y coordinate.</param>
        /// <returns>self</returns>
        public Map<T> CrosshairPoint(double x, double y)
        {
            PointModel pointModel = new PointModel(x, y);
            Model.CrosshairPoint = pointModel;
            return this;
        }

        /// <summary>
        /// Set HtmlAttributes to the HTML div element
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public Map<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }
#if MOBILE
		/// <summary>
		/// Sets the map model <see cref="MapModel.Theme"/>.
		/// </summary>
		/// <param name="theme">Theme to apply.</param>
		/// <returns>self</returns>
		public Map<T> Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}
#endif

        #endregion

        #region Public Methods

        /// <summary>
        /// Render the map widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>Html String</returns>
        public HtmlString Render()
        {
            return new HtmlString(new MapRenderer(this._helper, this.Model).Render());
        }

        #endregion
    }
}
