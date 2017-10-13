#region using
using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// Wrapper for <see cref="FunnelChartModel"/> model
	/// </summary>
	/// <typeparam name="T"></typeparam>
	/// <remarks></remarks>
	public partial class FunnelChart<T>
		where T : class
	{
		#region Members
		IHtmlHelper _helper;
		#endregion

		#region Model
		/// <summary>
		/// a reference to the model where all configurations are set as properties
		/// </summary>
		public FunnelChartModel Model { get; set; }
		#endregion

		#region Constructors
		/// <summary>
		/// Initializes a new instance of the <see cref="T:FunnelChart"/> class.
		/// </summary>
		/// <param name="helper">The helper.</param>
		public FunnelChart(IHtmlHelper helper)
			: base()
		{
			this._helper = helper;
			this.Model = new FunnelChartModel();
		}
		#endregion

		#region Setters (chaining): simple
		/// <summary>
		/// <see cref="ChartModelBase.ID"/>
		/// </summary>
		/// <param name="id">The id.</param>
		/// <returns>self</returns>
		public FunnelChart<T> ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.LocalSchemaTransform"/>
		/// </summary>
		/// <param name="localSchemaTransform"></param>
		/// <returns></returns>
		public FunnelChart<T> LocalSchemaTransform(bool localSchemaTransform)
		{
			this.Model.LocalSchemaTransform = localSchemaTransform;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.Width"/>.
		/// </summary>
		/// <param name="width">The width.</param>
		/// <returns>self</returns>
		public FunnelChart<T> Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.Height"/>.
		/// </summary>
		/// <param name="height">The height.</param>
		/// <returns>self</returns>
		public FunnelChart<T> Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.DataBind()"/>.
		/// </summary>
		/// <returns>self</returns>
		public FunnelChart<T> DataBind()
		{
			this.Model.DataBind();
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.DataSource"/>.
		/// </summary>
		/// <param name="dataSource">The data source.</param>
		/// <returns>self</returns>
		public FunnelChart<T> DataSource(object dataSource)
		{
			this.Model.DataSource = dataSource;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.DataSourceUrl"/>.
		/// </summary>
		/// <param name="dataSourceUrl">The data source URL.</param>
		/// <returns>self</returns>
		public FunnelChart<T> DataSourceUrl(string dataSourceUrl)
		{
			this.Model.DataSourceUrl = dataSourceUrl;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.DataSourceType"/>.
		/// </summary>
		/// <param name="dataSourceType">Type of the data source.</param>
		/// <returns>self</returns>
		public FunnelChart<T> DataSourceType(string dataSourceType)
		{
			this.Model.DataSourceType = dataSourceType;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.ResponseDataKey"/>.
		/// </summary>
		/// <param name="responseDataKey">The response data key.</param>
		/// <returns>self</returns>
		public FunnelChart<T> ResponseDataKey(string responseDataKey)
		{
			this.Model.ResponseDataKey = responseDataKey;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.MaxRecCount"/>.
		/// </summary>
		/// <param name="max">Maximum number or slices displayed by chart.</param>
		/// <returns>self</returns>
		public FunnelChart<T> MaxRecCount(int max)
		{
			this.Model.MaxRecCount = max;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.ResponseTotalRecCountKey"/>.
		/// </summary>
		/// <param name="key">Key in response.</param>
		/// <returns>self</returns>
		public FunnelChart<T> ResponseTotalRecCountKey(string key)
		{
			this.Model.ResponseTotalRecCountKey = key;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.TooltipTemplate"/>.
		/// </summary>
		/// <param name="tooltip">Tooltip content.</param>
		/// <returns>self</returns>
		public FunnelChart<T> TooltipTemplate(string tooltip)
		{
			this.Model.TooltipTemplate = tooltip;
			return this;
		}

		/// <summary>
		/// <see cref="FunnelChartModel.BezierPoints"/>.
		/// </summary>
		/// <param name="points">List of points.</param>
		/// <returns>self</returns>
		public FunnelChart<T> BezierPoints(string points)
		{
			this.Model.BezierPoints = points;
			return this;
		}

		/// <summary>
		/// Set HtmlAttributes to the HTML div element
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public FunnelChart<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

		/// <summary>
		/// <see cref="FunnelChartModel.FormatInnerLabel"/>.
		/// </summary>
		/// <param name="function">javascript function.</param>
		/// <returns>self</returns>
		public FunnelChart<T> FormatInnerLabel(string function)
		{
			this.Model.FormatInnerLabel = function;
			return this;
		}

		/// <summary>
		/// <see cref="FunnelChartModel.FormatOuterLabel"/>.
		/// </summary>
		/// <param name="function">javascript function.</param>
		/// <returns>self</returns>
		public FunnelChart<T> FormatOuterLabel(string function)
		{
			this.Model.FormatOuterLabel = function;
			return this;
		}

		/// <summary>
		/// <see cref="FunnelChartModel.Brushes"/>.
		/// </summary>
		/// <param name="colors">Array of colors for slices.</param>
		/// <returns>self</returns>
        [Obsolete("This method is being removed to normalize with the other MVC wrappers that take brush collections")]
		public FunnelChart<T> Brushes(string[] colors)
		{
			this.Model.Brushes = colors;
			return this;
		}

		/// <summary>
		/// <see cref="FunnelChartModel.Outlines"/>.
		/// </summary>
		/// <param name="colors">Array of colors for outlines of slices.</param>
		/// <returns>self</returns>
        [Obsolete("This method is being removed to normalize with the other MVC wrappers that take brush collections")]
		public FunnelChart<T> Outlines(string[] colors)
		{
			this.Model.Outlines = colors;
			return this;
		}


        /// <summary>
        /// the chart brushes
        /// </summary>
        public FunnelChart<T> Brushes(List<string> brushes)
        {
            Model.BrushesList = brushes;
            return this;
        }

        /// <summary>
        /// the chart brushes
        /// </summary>
        public FunnelChart<T> Brushes(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.BrushesList = toSet;
            return this;
        }

        /// <summary>
        /// the chart outlines
        /// </summary>
        public FunnelChart<T> Outlines(List<string> outlines)
        {
            Model.OutlinesList = outlines;
            return this;
        }

        /// <summary>
        /// the chart outlines
        /// </summary>
        public FunnelChart<T> Outlines(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.OutlinesList = toSet;
            return this;
        }
#if MOBILE
		/// <summary>
		/// <see cref="ChartModelBase.Theme"/>.
		/// </summary>
		/// <param name="theme">Theme to apply.</param>
		/// <returns>self</returns>
		public FunnelChart<T> Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}
#endif
        #endregion

        #region Setters: Legend, ClientEvents, ShapeStyle
        /// <summary>
        /// <see cref="FunnelChartModel.Legend"/>.
        /// </summary>
        /// <param name="builder"></param>
        /// <returns>self</returns>
        public FunnelChart<T> Legend(Action<Legend<T>> builder)
        {
            Legend<T> b = new Legend<T>();
            builder(b);
            Model.Legend = b.Model;
            return this;
        }
#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events"></param>
		/// <returns></returns>
#else
        /// <summary>
        /// <see cref="ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="events"></param>
        /// <returns></returns>
#endif
        public FunnelChart<T> ClientEvents(Dictionary<string, string> events)
		{
			this.Model.ClientEvents = events;
			return this;
		}

#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
#else
		/// <summary>
		/// <see cref="ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
#endif
		public FunnelChart<T> AddClientEvent(string eventName, string jsFunction)
		{
			this.Model.AddClientEvent(eventName, jsFunction);
			return this;
		}

		/// <summary>
		/// <see cref="FunnelChartModel.SelectedSliceStyle"/>.
		/// </summary>
		public FunnelChart<T> SelectedSliceStyle(Action<ShapeStyle> builder)
		{
			ShapeStyle b = new ShapeStyle();
			builder(b);
			Model.SelectedSliceStyle = b.Model;
			return this;
		}

		/// <summary>
		/// <see cref="FunnelChartModel.UnselectedSliceStyle"/>.
		/// </summary>
		public FunnelChart<T> UnselectedSliceStyle(Action<ShapeStyle> builder)
		{
			ShapeStyle b = new ShapeStyle();
			builder(b);
			Model.UnselectedSliceStyle = b.Model;
			return this;
		}
		#endregion

		#region Render
		/// <summary>
		/// Render the chart widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>Html String</returns>
		public HtmlString Render()
		{
			return new HtmlString(new FunnelChartRenderer(this._helper, this.Model).Render());
		}
		#endregion
	}
}
