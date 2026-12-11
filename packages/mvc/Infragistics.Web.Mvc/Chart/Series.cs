using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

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
    public abstract class SeriesBase<T>
    {
        /// <summary>
        /// The model for storing configuration information for the series.
        /// </summary>
        public abstract SeriesModel SeriesModel { get; }
    }

    /// <summary>
    /// A wrapper for configuring a series with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The type of the items in the data source.</typeparam>
    /// <typeparam name="M">The type of the model for storing the configuration information.</typeparam>
    /// <typeparam name="A">The actual concrete type of the wrapper.</typeparam>
    public partial class Series<T, M, A>
        : SeriesBase<T>
        where T : class
        where M : SeriesModel, new()
        where A : Series<T, M, A>
    {
        /// <summary>
        /// The model for storing configuration information for the series.
        /// </summary>
        public override SeriesModel SeriesModel
        {
            get
            {
                return Model;
            }
        }

        private M _model = new M();

        /// <summary>
        /// The model for storing configuration information for the series.
        /// </summary>
        public M Model { get { return _model; } }

        /// <summary>
        /// Sets the series model <see cref="T:SeriesModel.DataSourceUrl"/>.
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public A DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return (A)this;
        }

        /// <summary>
        /// Sets the series model <see cref="T:SeriesModel.DataSourceType"/>.
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public A DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return (A)this;
        }

        /// <summary>
        /// Sets the series model <see cref="T:SeriesModel.DataSource"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public A ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return (A)this;
        }

        /// <summary>
        /// Sets the series model <see cref="T:SeriesModel.ResponseDataType"/>.
        /// </summary>
        /// <param name="responseDataType">Type of the response data.</param>
        /// <returns>self</returns>
        public A ResponseDataType(string responseDataType)
        {
            this.Model.ResponseDataType = responseDataType;
            return (A)this;
        }

        /// <summary>
        /// Sets the series model <see cref="T:SeriesModel.Title"/>.
        /// </summary>
        /// <param name="title">Title of the series data.</param>
        /// <returns>self</returns>
        public A Title(string title)
        {
            this.Model.Title = title;
            return (A)this;
        }

        /// <summary>
        /// Sets the series model <see cref="T:SeriesModel.ShowTooltip"/>.
        /// </summary>
        /// <param name="showToolTip">if set to <c>true</c> [show tool tip].</param>
        /// <returns>self</returns>
        public A ShowTooltip(bool showToolTip)
        {
            this.Model.ShowTooltip = showToolTip;
            return (A)this;
        }

        /// <summary>
        /// Sets the series model <see cref="T:SeriesModel.TooltipTemplate"/>.
        /// </summary>
        /// <param name="tooltipTemplate">if using jQuery templating, sets the template name to use for the tooltip.</param>
        /// <returns>self</returns>
        public A TooltipTemplate(string tooltipTemplate)
        {
            this.Model.TooltipTemplate = tooltipTemplate;
            return (A)this;
        }

        /// <summary>
        /// the chart legend
        /// </summary>
        public A Legend(Action<Legend<T>> builder)
        {
            Legend<T> b = new Legend<T>();
            builder(b);
            this.Model.Legend = b.Model;
            return (A)this;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="localSchemaTransform"></param>
        /// <returns></returns>
        public A LocalSchemaTransform(bool localSchemaTransform)
        {
            this.Model.LocalSchemaTransform = localSchemaTransform;
            return (A)this;
        }

    }
}