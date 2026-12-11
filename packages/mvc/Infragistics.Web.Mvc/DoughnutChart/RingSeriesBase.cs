using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using System.Web.Mvc;
using System.Linq.Expressions;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// A wrapper for configuring a series with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The type of the items in the data source.</typeparam>
    public abstract class RingSeriesBaseBase<T>
    {
        /// <summary>
        /// The model for storing configuration information for the series.
        /// </summary>
        public abstract RingSeriesBaseModel SeriesModel { get; }
    }

	///<summary>
	///wrapper around RingSeriesBaseModel class
	///</summary>
    public /*abstract*/ partial class RingSeriesBase<T, M, A>
        : RingSeriesBaseBase<T>
		where T : class
		where M : RingSeriesBaseModel, new()
		where A : RingSeriesBase<T, M, A>
	{
        /// <summary>
        /// Gets the series model.
        /// </summary>
        /// <value>
        /// The series model.
        /// </value>
        public override RingSeriesBaseModel SeriesModel
        {
            get { return _model; }
        }

        private M _model = new M();
        /// <summary>
        /// Gets the model.
        /// </summary>
        /// <value>
        /// The model.
        /// </value>
        public M Model
        {
            get
            {
                return _model;
            }
        }

        /// <summary>
        /// Performs databinding for the data chart model <see cref="RingSeriesBaseModel.DataBind()"/>.
        /// </summary>
        /// <returns>self</returns>
        internal RingSeriesBase<T, M, A> DataBind()
        {
            this.Model.DataBind();
            return this;
        }
        
        /// <summary>
        /// Sets the data chart model <see cref="RingSeriesBaseModel.DataSourceUrl"/>.
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="RingSeriesBaseModel.DataSourceType"/>.
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="RingSeriesBaseModel.ResponseDataKey"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="RingSeriesBaseModel.ResponseDataType"/>.
        /// </summary>
        /// <param name="responseDataType">Type of the response data.</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> ResponseDataType(string responseDataType)
        {
            this.Model.ResponseDataType = responseDataType;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartBaseModel.ValueMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> ValueMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.ValueMemberPath = metadata.PropertyName;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartBaseModel.LabelMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> LabelMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.LabelMemberPath = metadata.PropertyName;
            return this;
        }

        /// <summary>
        /// Sets the series model <see cref="RingSeriesBaseModel.ShowTooltip"/>.
        /// </summary>
        /// <param name="showToolTip">if set to <c>true</c> [show tool tip].</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> ShowTooltip(bool showToolTip)
        {
            this.Model.ShowTooltip = showToolTip;
            return this;
        }

        /// <summary>
        /// Sets the series model <see cref="RingSeriesBaseModel.TooltipTemplate"/>.
        /// </summary>
        /// <param name="tooltipTemplate">if using jQuery templating, sets the template name to use for the tooltip.</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> TooltipTemplate(string tooltipTemplate)
        {
            this.Model.TooltipTemplate = tooltipTemplate;
            return this;
        }

        /// <summary>
        /// <see cref="DataChartModel.LocalSchemaTransform"/>
        /// </summary>
        /// <param name="localSchemaTransform"></param>
        /// <returns></returns>
        public RingSeriesBase<T, M, A> LocalSchemaTransform(bool localSchemaTransform)
        {
            this.Model.LocalSchemaTransform = localSchemaTransform;
            return this;
        }

        /// <summary>
        /// <see cref="RingSeriesBaseModel.Brushes"/>.
        /// </summary>
        /// <param name="colors">Array of colors for slices.</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> Brushes(string[] colors)
        {
            this.Model.Brushes = colors;
            return this;
        }

        /// <summary>
        /// <see cref="RingSeriesBaseModel.Outlines"/>.
        /// </summary>
        /// <param name="colors">Array of colors for outlines of slices.</param>
        /// <returns>self</returns>
        public RingSeriesBase<T, M, A> Outlines(string[] colors)
        {
            this.Model.Outlines = colors;
            return this;
        }

        /// <summary>
        /// <see cref="RingSeriesBaseModel.SelectedStyle"/>.
        /// </summary>
        public RingSeriesBase<T, M, A> SelectedStyle(Action<ShapeStyle> builder)
        {
            ShapeStyle b = new ShapeStyle();
            builder(b);
            Model.SelectedStyle = b.Model;
            return this;
        }

        /// <summary>
        /// The series legend
        /// </summary>
        public RingSeriesBase<T, M, A> Legend(Action<Legend<T>> builder)
        {
            Legend<T> b = new Legend<T>();
            builder(b);
            this.Model.Legend = b.Model;
            return this;
        }
		/// <summary>
		/// <see cref="RingSeriesBaseModel.FormatLabel"/>
		/// </summary>
		/// <param name="formatLabel"></param>
		/// <returns></returns>
        public RingSeriesBase<T, M, A> FormatLabel(string formatLabel)
        {
            this.Model.FormatLabel = formatLabel;
            return this;
        }

		/// <summary>
		/// <see cref="RingSeriesBaseModel.IsSurfaceInteractionDisabled"/>
		/// </summary>
		/// <param name="isSurfaceInteractionDisabled"></param>
		/// <returns></returns>
		public RingSeriesBase<T, M, A> IsSurfaceInteractionDisabled(bool isSurfaceInteractionDisabled)
        {
            this.Model.IsSurfaceInteractionDisabled = isSurfaceInteractionDisabled;
            return this;
        }
	}
}
