using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Linq.Expressions;
using Infragistics.Web.Mvc;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Wrapper for <see cref="CategoryChartModel"/> model
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <remarks></remarks>
    public partial class CategoryChart<T>
        where T : class
    {
        #region Members

        HtmlHelper _helper;

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="T:CategoryChart"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public CategoryChart(HtmlHelper helper)
            : base()
        {
            this._helper = helper;
            this.Model = new CategoryChartModel();
        }

        #endregion

        #region Setters (for Chaining)

        /// <summary>
        /// Sets the chart model ID.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <returns>self</returns>
        public CategoryChart<T> ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// <see cref="ChartModelBase.LocalSchemaTransform"/>
        /// </summary>
        /// <param name="localSchemaTransform"></param>
        /// <returns></returns>
        public CategoryChart<T> LocalSchemaTransform(bool localSchemaTransform)
        {
            this.Model.LocalSchemaTransform = localSchemaTransform;
            return this;
        }

        /// <summary>
        /// Sets the Data Chart Model <see cref="ChartModelBase.Width"/>.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public CategoryChart<T> Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="ChartModelBase.Height"/>.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public CategoryChart<T> Height(string height)
        {
            this.Model.Height = height;
            return this;
        }
        /*
		///<summary>
		///Sets the string path to the value column.
		///</summary>
		public CategoryChart<T> ValueMemberPath<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			//var t = typeof(TProperty);
			var key = e.Member.Name;
			this.Model.ValueMemberPath = key;
			return (CategoryChart<T>)this;
		}
		
		///<summary>
		///String identifier of a column or property name to get labels from on each item in the ItemsSource.  These labels will be retrieved from the first and last item, and displayed by the horizontal axis.
		///</summary>
		public CategoryChart<T> LabelMemberPath<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			//var t = typeof(TProperty);
			var key = e.Member.Name;
			this.Model.LabelMemberPath = key;
			return (CategoryChart<T>)this;
		}
		*/
        /// <summary>
        /// Performs databinding for the data chart model <see cref="ChartModelBase.DataBind()"/>.
        /// </summary>
        /// <returns>self</returns>
        public CategoryChart<T> DataBind()
        {
            this.Model.DataBind();
            return this;
        }

        /// <summary>
        /// <see cref="ChartModelBase.DataSource"/>.
        /// </summary>
        /// <param name="dataSource">The data source.</param>
        /// <returns>self</returns>
        public CategoryChart<T> DataSource(object dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="ChartModelBase.DataSourceUrl"/>.
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public CategoryChart<T> DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="ChartModelBase.DataSourceType"/>.
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public CategoryChart<T> DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="ChartModelBase.ResponseDataKey"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public CategoryChart<T> ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this;
        }

        /// <summary>
        /// <see cref="ChartModelBase.MaxRecCount"/>.
        /// </summary>
        /// <param name="max">Maximum number of records displayed by chart.</param>
        /// <returns>self</returns>
        public CategoryChart<T> MaxRecCount(int max)
        {
            this.Model.MaxRecCount = max;
            return this;
        }

        /// <summary>
        /// <see cref="ChartModelBase.ResponseTotalRecCountKey"/>.
        /// </summary>
        /// <param name="key">Key in response.</param>
        /// <returns>self</returns>
        public CategoryChart<T> ResponseTotalRecCountKey(string key)
        {
            this.Model.ResponseTotalRecCountKey = key;
            return this;
        }

        /// <summary>
        /// Set HtmlAttributes to the HTML div element
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public CategoryChart<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// Sets the CategoryChart Model <see cref="CategoryChartModel.FormatLabel"/>.
        /// </summary>
        /// <param name="function">The javascript function.</param>
        /// <returns>self</returns>
        public CategoryChart<T> FormatLabel(string function)
        {
            this.Model.FormatLabel = function;
            return this;
        }

        /// <summary>
        /// Sets the CategoryChart Model <see cref="CategoryChartModel.IncludedProperties"/>.
        /// </summary>
        /// <param name="properties">The properties to include.</param>
        /// <returns>self</returns>
        public CategoryChart<T> ExcludedProperties(string[] properties)
        {
            this.Model.ExcludedProperties = properties;
            return this;
        }

        /// <summary>
        /// Sets the CategoryChart Model <see cref="CategoryChartModel.ExcludedProperties"/>.
        /// </summary>
        /// <param name="properties">The properties to exclude.</param>
        /// <returns>self</returns>
        public CategoryChart<T> IncludedProperties(string[] properties)
        {
            this.Model.IncludedProperties = properties;
            return this;
        }

        /// <summary>
        /// the chart legend
        /// </summary>
        public CategoryChart<T> Legend(Action<Legend<T>> builder)
        {
            Legend<T> b = new Legend<T>();
            builder(b);
            Model.Legend = b.Model;
            return this;
        }

        public CategoryChart<T> XAxisFormatLabel(string function)
        {
            this.Model.XAxisFormatLabel = function;
            return this;
        }
        public CategoryChart<T> YAxisFormatLabel(string function)
        {
            this.Model.YAxisFormatLabel = function;
            return this;
        }

        public CategoryChart<T> Brushes(List<string> brushes)
        {
            Model.Brushes = brushes;
            return this;
        }

        /// <summary>
        /// the chart brushes
        /// </summary>
        public CategoryChart<T> Brushes(Action<List<Brush>> action)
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
        public CategoryChart<T> Outlines(List<string> outlines)
        {
            Model.Outlines = outlines;
            return this;
        }

        /// <summary>
        /// the chart outlines
        /// </summary>
        public CategoryChart<T> Outlines(Action<List<Brush>> action)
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
        public CategoryChart<T> MarkerBrushes(List<string> markerBrushes)
        {
            Model.MarkerBrushes = markerBrushes;
            return this;
        }

        /// <summary>
        /// the chart marker brushes
        /// </summary>
        public CategoryChart<T> MarkerBrushes(Action<List<Brush>> action)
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
        public CategoryChart<T> MarkerOutlines(List<string> markerOutlines)
        {
            Model.MarkerOutlines = markerOutlines;
            return this;
        }

        /// <summary>
        /// the chart marker outlines
        /// </summary>
        public CategoryChart<T> MarkerOutlines(Action<List<Brush>> action)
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

        public CategoryChart<T> MarkerTypes(List<MarkerType> markerTypes)
        {
            Model.MarkerTypes = markerTypes;
            return this;
        }
        public CategoryChart<T> NegativeBrushes(List<string> NegativeBrushes)
        {
            Model.NegativeBrushes = NegativeBrushes;
            return this;
        }

        /// <summary>
        /// the chart Negative brushes
        /// </summary>
        public CategoryChart<T> NegativeBrushes(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.NegativeBrushes = toSet;
            return this;
        }
        public CategoryChart<T> NegativeOutlines(List<string> NegativeOutlines)
        {
            Model.NegativeOutlines = NegativeOutlines;
            return this;
        }

        /// <summary>
        /// the chart Negative outlines
        /// </summary>
        public CategoryChart<T> NegativeOutlines(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.NegativeOutlines = toSet;
            return this;
        }
        public CategoryChart<T> TooltipTemplate(string value)
        {
            Model.TooltipTemplate = value;
            return this;
        }
        public CategoryChart<T> TrendLineBrushes(List<string> TrendLineBrushes)
        {
            Model.TrendLineBrushes = TrendLineBrushes;
            return this;
        }

        /// <summary>
        /// the chart TrendLine brushes
        /// </summary>
        public CategoryChart<T> TrendLineBrushes(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.TrendLineBrushes = toSet;
            return this;
        }
        public CategoryChart<T> WindowRect(double left, double top, double width, double height)
        {
            CanvasRectModel rectModel = new CanvasRectModel(left, top, width, height);
            Model.WindowRect = rectModel;
            return this;
        }
        public CategoryChart<T> XAxisExtent(double value)
        {
            Model.XAxisExtent = value;
            return this;
        }
        public CategoryChart<T> YAxisExtent(double value)
        {
            Model.YAxisExtent = value;
            return this;
        }
        public CategoryChart<T> XAxisLabel(string value)
        {
            Model.XAxisLabel = value;
            return this;
        }
        public CategoryChart<T> YAxisLabel(string value)
        {
            Model.YAxisLabel = value;
            return this;
        }
        #endregion
        /*
		#region Setters: ClientEvents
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
		public CategoryChart<T> ClientEvents(Dictionary<string, string> events)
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
		public CategoryChart<T> AddClientEvent(string eventName, string jsFunction)
		{
			this.Model.AddClientEvent(eventName, jsFunction);
			return this;
		}
		#endregion
		*/
        #region Setters: Theme (mobile)
#if MOBILE
		/// <summary>
		/// Sets the map model <see cref="ChartModelBase.Theme"/>.
		/// </summary>
		/// <param name="theme">Theme to apply.</param>
		/// <returns>self</returns>
		public CategoryChart<T> Theme(string theme)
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
        public MvcHtmlString Render()
        {
            return MvcHtmlString.Create(new CategoryChartRenderer(this._helper, this.Model).Render());
        }
        #endregion
    }

    public abstract partial class DomainChart<T, M, A>
        where T : class
        where M : DomainChartModel, new()
        where A : DomainChart<T, M, A>
    {
        #region Model
        /// <summary>
        /// a reference to the model where all configurations are set as properties
        /// </summary>
        internal CategoryChartModel Model { get; set; }
        #endregion
    }
}
