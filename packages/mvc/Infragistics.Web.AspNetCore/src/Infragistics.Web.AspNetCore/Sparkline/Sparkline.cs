using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// Wrapper for <see cref="SparklineModel"/> model
	/// </summary>
	/// <typeparam name="T"></typeparam>
	/// <remarks></remarks>
	public partial class Sparkline<T>
		where T : class
	{
		#region Members

		IHtmlHelper _helper;

		#endregion

		#region Model
		/// <summary>
		/// a reference to the model where all configurations are set as properties
		/// </summary>
		public SparklineModel Model { get; set; }
		#endregion

		#region Constructors

		/// <summary>
		/// Initializes a new instance of the <see cref="T:Sparkline"/> class.
		/// </summary>
		/// <param name="helper">The helper.</param>
		public Sparkline(IHtmlHelper helper)
			: base()
		{
			this._helper = helper;
			this.Model = new SparklineModel();
		}

		#endregion

		#region Setters (for Chaining)

		/// <summary>
		/// Sets the chart model ID.
		/// </summary>
		/// <param name="id">The id.</param>
		/// <returns>self</returns>
		public Sparkline<T> ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.LocalSchemaTransform"/>
		/// </summary>
		/// <param name="localSchemaTransform"></param>
		/// <returns></returns>
		public Sparkline<T> LocalSchemaTransform(bool localSchemaTransform)
		{
			this.Model.LocalSchemaTransform = localSchemaTransform;
			return this;
		}

		/// <summary>
		/// Sets the Data Chart Model <see cref="ChartModelBase.Width"/>.
		/// </summary>
		/// <param name="width">The width.</param>
		/// <returns>self</returns>
		public Sparkline<T> Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// Sets the data chart model <see cref="ChartModelBase.Height"/>.
		/// </summary>
		/// <param name="height">The height.</param>
		/// <returns>self</returns>
		public Sparkline<T> Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		///<summary>
		///Sets the string path to the value column.
		///</summary>
		public Sparkline<T> ValueMemberPath<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			//var t = typeof(TProperty);
			var key = e.Member.Name;
			this.Model.ValueMemberPath = key;
			return (Sparkline<T>)this;
		}
		
		///<summary>
		///String identifier of a column or property name to get labels from on each item in the ItemsSource.  These labels will be retrieved from the first and last item, and displayed by the horizontal axis.
		///</summary>
		public Sparkline<T> LabelMemberPath<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			//var t = typeof(TProperty);
			var key = e.Member.Name;
			this.Model.LabelMemberPath = key;
			return (Sparkline<T>)this;
		}

		/// <summary>
		/// Performs databinding for the data chart model <see cref="ChartModelBase.DataBind()"/>.
		/// </summary>
		/// <returns>self</returns>
		public Sparkline<T> DataBind()
		{
			this.Model.DataBind();
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.DataSource"/>.
		/// </summary>
		/// <param name="dataSource">The data source.</param>
		/// <returns>self</returns>
		public Sparkline<T> DataSource(object dataSource)
		{
			this.Model.DataSource = dataSource;
			return this;
		}

		/// <summary>
		/// Sets the data chart model <see cref="ChartModelBase.DataSourceUrl"/>.
		/// </summary>
		/// <param name="dataSourceUrl">The data source URL.</param>
		/// <returns>self</returns>
		public Sparkline<T> DataSourceUrl(string dataSourceUrl)
		{
			this.Model.DataSourceUrl = dataSourceUrl;
			return this;
		}

		/// <summary>
		/// Sets the data chart model <see cref="ChartModelBase.DataSourceType"/>.
		/// </summary>
		/// <param name="dataSourceType">Type of the data source.</param>
		/// <returns>self</returns>
		public Sparkline<T> DataSourceType(string dataSourceType)
		{
			this.Model.DataSourceType = dataSourceType;
			return this;
		}

		/// <summary>
		/// Sets the data chart model <see cref="ChartModelBase.ResponseDataKey"/>.
		/// </summary>
		/// <param name="responseDataKey">The response data key.</param>
		/// <returns>self</returns>
		public Sparkline<T> ResponseDataKey(string responseDataKey)
		{
			this.Model.ResponseDataKey = responseDataKey;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.MaxRecCount"/>.
		/// </summary>
		/// <param name="max">Maximum number of records displayed by chart.</param>
		/// <returns>self</returns>
		public Sparkline<T> MaxRecCount(int max)
		{
			this.Model.MaxRecCount = max;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.ResponseTotalRecCountKey"/>.
		/// </summary>
		/// <param name="key">Key in response.</param>
		/// <returns>self</returns>
		public Sparkline<T> ResponseTotalRecCountKey(string key)
		{
			this.Model.ResponseTotalRecCountKey = key;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.TooltipTemplate"/>.
		/// </summary>
		/// <param name="tooltip">Tooltip content.</param>
		/// <returns>self</returns>
		public Sparkline<T> TooltipTemplate(string tooltip)
		{
			this.Model.TooltipTemplate = tooltip;
			return this;
		}

		/// <summary>
		/// Set HtmlAttributes to the HTML div element
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public Sparkline<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

		/// <summary>
		/// Sets the Sparkline Model <see cref="SparklineModel.FormatLabel"/>.
		/// </summary>
		/// <param name="function">The javascript function.</param>
		/// <returns>self</returns>
		public Sparkline<T> FormatLabel(string function)
		{
			this.Model.FormatLabel = function;
			return this;
		}
		#endregion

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
		public Sparkline<T> ClientEvents(Dictionary<string, string> events)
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
		public Sparkline<T> AddClientEvent(string eventName, string jsFunction)
		{
			this.Model.AddClientEvent(eventName, jsFunction);
			return this;
		}
		#endregion

		#region Setters: Theme (mobile)
#if MOBILE
		/// <summary>
		/// Sets the map model <see cref="ChartModelBase.Theme"/>.
		/// </summary>
		/// <param name="theme">Theme to apply.</param>
		/// <returns>self</returns>
		public Sparkline<T> Theme(string theme)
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
			return new HtmlString(new SparklineRenderer(this._helper, this.Model).Render());
		}
		#endregion
	}
}
