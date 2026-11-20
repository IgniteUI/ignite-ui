using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;


#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Wrapper for <see cref="DataChartModel"/> model
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <remarks></remarks>
    public partial class DataChart<T>
        : SeriesViewer<T, DataChartModel, DataChart<T>>
        where T : class
    {
        #region Members

        IHtmlHelper _helper;

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="T:DataChart"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public DataChart(IHtmlHelper helper)
            : base()
        {
            this._helper = helper;
        }

        #endregion

        #region Setters (for Chaining)

        /// <summary>
        /// Sets the chart model ID.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <returns>self</returns>
        public DataChart<T> ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// <see cref="DataChartModel.LocalSchemaTransform"/>
        /// </summary>
        /// <param name="localSchemaTransform"></param>
        /// <returns></returns>
        public DataChart<T> LocalSchemaTransform(bool localSchemaTransform)
        {
            this.Model.LocalSchemaTransform = localSchemaTransform;
            return this;
        }

        /// <summary>
        /// Sets the Data Chart Model <see cref="DataChartModel.Width"/>.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public DataChart<T> Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="DataChartModel.Height"/>.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public DataChart<T> Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Performs databinding for the data chart model <see cref="DataChartModel.DataBind()"/>.
        /// </summary>
        /// <returns>self</returns>
        public DataChart<T> DataBind()
        {
            this.Model.DataBind();
            return this;
        }


        /// <summary>
        /// Builds axes for the chart.
        /// </summary>
        /// <param name="builder">The builder.</param>
        /// <returns>self</returns>
        /// <remarks></remarks>
        public DataChart<T> Axes(Action<AxesBuilder<T>> builder)
        {
            AxesBuilder<T> b = new AxesBuilder<T>();
            builder(b);
            Model.Axes = b.Axes;
            return this;
        }

        /// <summary>
        /// Builds series for the chart.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public DataChart<T> Series(Action<SeriesBuilder<T>> builder)
        {
            SeriesBuilder<T> b = new SeriesBuilder<T>();
            builder(b);
            Model.Series = b.Series;
            return this;
        }

        /// <summary>
        /// the chart legend
        /// </summary>
        public DataChart<T> Legend(Action<Legend<T>> builder)
        {
            Legend<T> b = new Legend<T>();
            builder(b);
            Model.Legend = b.Model;
            return this;
        }


        /// <summary>
        /// the chart brushes
        /// </summary>
        public DataChart<T> Brushes(List<string> brushes)
        {
            Model.Brushes = brushes;
            return this;
        }

        /// <summary>
        /// the chart brushes
        /// </summary>
        public DataChart<T> Brushes(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.Brushes = toSet;
            return this;
        }

        /// <summary>
        /// the chart marker brushes
        /// </summary>
        public DataChart<T> MarkerBrushes(List<string> markerBrushes)
        {
            Model.MarkerBrushes = markerBrushes;
            return this;
        }

        /// <summary>
        /// the chart marker brushes
        /// </summary>
        public DataChart<T> MarkerBrushes(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.MarkerBrushes = toSet;
            return this;
        }

        /// <summary>
        /// the chart outlines
        /// </summary>
        public DataChart<T> Outlines(List<string> outlines)
        {
            Model.Outlines = outlines;
            return this;
        }

        /// <summary>
        /// the chart outlines
        /// </summary>
        public DataChart<T> Outlines(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.Outlines = toSet;
            return this;
        }

        /// <summary>
        /// the chart marker outlines
        /// </summary>
        public DataChart<T> MarkerOutlines(List<string> markerOutlines)
        {
            Model.MarkerOutlines = markerOutlines;
            return this;
        }

        /// <summary>
        /// the chart marker outlines
        /// </summary>
        public DataChart<T> MarkerOutlines(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.MarkerOutlines = toSet;
            return this;
        }

        /// <summary>
        /// the chart preview rectangle
        /// </summary>
        public DataChart<T> PreviewRect(double left, double top, double width, double height)
        {
            CanvasRectModel rectModel = new CanvasRectModel(left, top, width, height);
            Model.PreviewRect = rectModel;
            return this;
        }

        /// <summary>
        /// Sets the map model <see cref="DataChartModel.CrosshairPoint"/>.
        /// </summary>
        /// <param name="x">The x coordinate.</param>
        /// <param name="y">The y coordinate.</param>
        /// <returns>self</returns>
        public DataChart<T> CrosshairPoint(double x, double y)
        {
            PointModel pointModel = new PointModel(x, y);
            Model.CrosshairPoint = pointModel;
            return this;
        }

        /// <summary>
        /// the chart sync channel
        /// </summary>
        public new DataChart<T> SyncChannel(string syncChannel)
        {
            Model.SyncChannel = syncChannel;
            return this;
        }

        /// <summary>
        /// the chart synchronize vertically
        /// </summary>
        public DataChart<T> SynchronizeVertically(bool synchronizeVertically)
        {
            Model.SynchronizeVertically = synchronizeVertically;
            return this;
        }

        /// <summary>
        /// the chart synchronize horizontally
        /// </summary>
        public DataChart<T> SynchronizeHorizontally(bool synchronizeHorizontally)
        {
            Model.SynchronizeHorizontally = synchronizeHorizontally;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="DataChartModel.DataSourceUrl"/>.
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public DataChart<T> DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="DataChartModel.DataSourceType"/>.
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public DataChart<T> DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="DataChartModel.ResponseDataKey"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public DataChart<T> ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="DataChartModel.ResponseDataType"/>.
        /// </summary>
        /// <param name="responseDataType">Type of the response data.</param>
        /// <returns>self</returns>
        public DataChart<T> ResponseDataType(string responseDataType)
        {
            this.Model.ResponseDataType = responseDataType;
            return this;
        }

        /// <summary>
        /// Set HtmlAttributes to the HTML div element
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public DataChart<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }
#if MOBILE
		/// <summary>
		/// Sets the map model <see cref="DataChartModel.Theme"/>.
		/// </summary>
		/// <param name="theme">Theme to apply.</param>
		/// <returns>self</returns>
		public DataChart<T> Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}
#endif

        #endregion

        #region Public Methods

        /// <summary>
        /// Render the chart widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>Html String</returns>
        public HtmlString Render()
        {
            return new HtmlString(new DataChartRenderer(this._helper, this.Model).Render());
        }

        #endregion
    }
}
