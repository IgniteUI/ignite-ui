using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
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
	///<summary>
	///wrapper around DoughnutChartModel class
	///</summary>
	public partial class DoughnutChart<T>
		where T : class
	{
        private DoughnutChartModel _model = new DoughnutChartModel();
        /// <summary>
        /// Gets the model.
        /// </summary>
        /// <value>
        /// The model.
        /// </value>
        public DoughnutChartModel Model
        {
            get
            {
                return _model;
            }
        }

          #region Members

        IHtmlHelper _helper;

        #endregion

        #region Contructor
        /// <summary>
        /// Initializes a new instance of the pie chart.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public DoughnutChart(IHtmlHelper helper)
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
        public DoughnutChart<T> ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets the tree model <see cref="PieChartModel.Width"/>.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public DoughnutChart<T> Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="PieChartModel.Height"/>.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public DoughnutChart<T> Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Builds series for the chart.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public DoughnutChart<T> Series(Action<RingSeriesBuilder<T>> builder)
        {
            RingSeriesBuilder<T> b = new RingSeriesBuilder<T>();
            builder(b);
            Model.Series = b.Series;
            return this;
        }

        /// <summary>
        /// Set HtmlAttributes to the HTML div element
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public DoughnutChart<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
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
            return new HtmlString(new DoughnutChartRenderer(this._helper, this.Model).Render());
        }

        /// <summary>
        /// Performs databinding for the data chart model <see cref="DoughnutChartModel.DataBind()"/>.
        /// </summary>
        /// <returns>self</returns>
        public DoughnutChart<T> DataBind()
        {
            this.Model.DataBind();
            return this;
        }
        #endregion
        #region ClientEvents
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
		public DoughnutChart<T> ClientEvents(Dictionary<string, string> events)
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
		public DoughnutChart<T> AddClientEvent(string eventName, string jsFunction)
		{
			this.Model.AddClientEvent(eventName, jsFunction);
			return this;
		}
		#endregion
	}
}
