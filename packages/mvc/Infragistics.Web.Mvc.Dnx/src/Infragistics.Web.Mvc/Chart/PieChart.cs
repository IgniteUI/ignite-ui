using System;
using System.Collections.Generic;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;
using Microsoft.AspNetCore.Html;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// A wrapper for configuring a pie chart with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The Type of the items in the data source.</typeparam>
	public partial class PieChart<T>
		: PieChartBase<T, PieChartModel, PieChart<T>>
		where T : class
	{
	
        #region Members

        IHtmlHelper _helper;

        #endregion

        #region Contructor
        /// <summary>
        /// Initializes a new instance of the pie chart.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public PieChart(IHtmlHelper helper)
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
        public PieChart<T> ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="PieChartModel.Width"/>.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public PieChart<T> Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartModel.Height"/>.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public PieChart<T> Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Performs databinding for the data chart model <see cref="PieChartModel.DataBind()"/>.
        /// </summary>
        /// <returns>self</returns>
        public PieChart<T> DataBind()
        {
            this.Model.DataBind();
            return this;
        }

        /// <summary>
        /// the chart legend
        /// </summary>
        public PieChart<T> Legend(Action<Legend<T>> builder)
        {
            Legend<T> b = new Legend<T>();
            builder(b);
            Model.Legend = b.Model;
            return this;
        }


        /// <summary>
        /// Sets the data chart model <see cref="PieChartModel.DataSourceUrl"/>.
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public PieChart<T> DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartModel.DataSourceType"/>.
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public PieChart<T> DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartModel.ExplodedSlices"/>.
        /// </summary>
        /// <param name="explodedSlices">The Expoleded slices, this should be a string of of indecies separated by a space. Example: "1 2".</param>
        /// <returns>self</returns>
        public PieChart<T> ExplodedSlices(string explodedSlices)
        {
            string[] slices = explodedSlices.Split(' ');
            List<int> index = new List<int>();
            foreach (string slice in slices)
            {
                int i;
                if (int.TryParse(slice, out i))
                    index.Add(i);
            }
            this.Model.ExplodedSlices = index.ToArray();
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartModel.ExplodedSlices"/>.
        /// </summary>
        /// <param name="explodedSlices">The Expoleded slices.</param>
        /// <returns>self</returns>
        public PieChart<T> ExplodedSlices(int[] explodedSlices)
        {
            this.Model.ExplodedSlices = explodedSlices;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartModel.ResponseDataKey"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public PieChart<T> ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartModel.ResponseDataType"/>.
        /// </summary>
        /// <param name="responseDataType">Type of the response data.</param>
        /// <returns>self</returns>
        public PieChart<T> ResponseDataType(string responseDataType)
        {
            this.Model.ResponseDataType = responseDataType;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartBaseModel.ValueMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public PieChart<T> ValueMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;

            Model.ValueMemberPath = metadata.PropertyName;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartBaseModel.LabelMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public PieChart<T> LabelMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;

            Model.LabelMemberPath = metadata.PropertyName;
            return this;
        }

        /// <summary>
        /// Sets the series model <see cref="PieChartModel.ShowTooltip"/>.
        /// </summary>
        /// <param name="showToolTip">if set to <c>true</c> [show tool tip].</param>
        /// <returns>self</returns>
        public PieChart<T> ShowTooltip(bool showToolTip)
        {
            this.Model.ShowTooltip = showToolTip;
            return this;
        }

        /// <summary>
        /// Sets the series model <see cref="PieChartModel.TooltipTemplate"/>.
        /// </summary>
        /// <param name="tooltipTemplate">if using jQuery templating, sets the template name to use for the tooltip.</param>
        /// <returns>self</returns>
        public PieChart<T> TooltipTemplate(string tooltipTemplate)
        {
            this.Model.TooltipTemplate = tooltipTemplate;
            return this;
        }

        /// <summary>
        /// <see cref="DataChartModel.LocalSchemaTransform"/>
        /// </summary>
        /// <param name="localSchemaTransform"></param>
        /// <returns></returns>
        public PieChart<T> LocalSchemaTransform(bool localSchemaTransform)
        {
            this.Model.LocalSchemaTransform = localSchemaTransform;
            return this;
        }

        /// <summary>
        /// Set HtmlAttributes to the HTML div element
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public PieChart<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// the chart brushes
        /// </summary>
        public PieChart<T> Brushes(List<string> brushes)
        {
            Model.Brushes = brushes;
            return this;
        }

        /// <summary>
        /// the chart brushes
        /// </summary>
        public PieChart<T> Brushes(Action<List<Brush>> action)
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
        /// the chart outlines
        /// </summary>
        public PieChart<T> Outlines(List<string> outlines)
        {
            Model.Outlines = outlines;
            return this;
        }

        /// <summary>
        /// the chart outlines
        /// </summary>
        public PieChart<T> Outlines(Action<List<Brush>> action)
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
#if MOBILE
		/// <summary>
		/// Sets the map model <see cref="PieChartModel.Theme"/>.
		/// </summary>
		/// <param name="theme">Theme to apply.</param>
		/// <returns>self</returns>
		public PieChart<T> Theme(string theme)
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
            return new HtmlString(new PieChartRenderer(this._helper, this.Model).Render());
        }

        #endregion
    }
}