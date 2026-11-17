using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///wrapper around LinearGauge class
	///</summary>
	public partial class LinearGauge<T>
		where T : class
	{
		#region Members
		IHtmlHelper _helper;
		#endregion

        private LinearGaugeModel _model = new LinearGaugeModel();
		/// <summary>
		/// The model to use to store configuration data.
		/// </summary>
        public LinearGaugeModel Model { get { return _model; } }

		#region Constructors
		/// <summary>
		/// Initializes a new instance of the <see cref="T:LinearGauge"/> class.
		/// </summary>
		/// <param name="helper">The helper.</param>
		public LinearGauge(IHtmlHelper helper)
			: base()
		{
			this._helper = helper;
		}
		#endregion

		/// <summary>
		/// <see cref="BulletGraphModel.ID"/>
		/// </summary>
		/// <param name="id">The id.</param>
		/// <returns>self</returns>
		public LinearGauge<T> ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

        /// <summary>
        /// Set HtmlAttributes to the HTML div element
        /// </summary>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
        /// <returns></returns>
        public LinearGauge<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// <see cref="BulletGraphModel.ValueToolTipTemplate"/>.
        /// </summary>
        /// <param name="tooltipTemplate">if using jQuery templating, sets the template name to use for the needle value tooltip.</param>
        /// <returns>self</returns>
        public LinearGauge<T> NeedleToolTipTemplate(string tooltipTemplate)
        {
            this.Model.NeedleToolTipTemplate = tooltipTemplate;
            return this;
        }

        /// <summary>
        /// Assigns the list of brushes to the ranges of the linear gauge.
        /// </summary>
        /// <param name="brushes">The list of range brushes</param>
        /// <returns>self</returns>
        public LinearGauge<T> RangeBrushes(List<string> brushes)
        {
            this.Model.RangeBrushes = brushes;
            return this;
        }

        /// <summary>
        /// Assigns the list of brushes to the ranges of the linear gauge.
        /// </summary>
        /// <param name="action">A function that populates the range brushes.</param>
        public LinearGauge<T> RangeBrushes(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.RangeBrushes = toSet;
            return this;
        }

        /// <summary>
        /// Assigns the list of outlines to the ranges of the linear gauge.
        /// </summary>
        /// <param name="outlines">The list of range outlines</param>
        /// <returns>self</returns>
        public LinearGauge<T> RangeOutlines(List<string> outlines)
        {
            this.Model.RangeOutlines = outlines;
            return this;
        }

        /// <summary>
        /// Assigns the list of outlines to the ranges of the linear gauge.
        /// </summary>
        /// <param name="action">A function that populates the range outlines.</param>
        public LinearGauge<T> RangeOutlines(Action<List<Brush>> action)
        {
            List<Brush> brushes = new List<Brush>();
            action(brushes);
            List<string> toSet = new List<string>();
            foreach (var brush in brushes)
            {
                toSet.Add(brush.Model.ToJson());
            }
            Model.RangeOutlines = toSet;
            return this;
        }

        /// <summary>
        /// Builds ranges for the linear gauge.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public LinearGauge<T> Ranges(Action<LinearGraphRangesBuilder<T>> builder)
        {
            LinearGraphRangesBuilder<T> b = new LinearGraphRangesBuilder<T>();
            builder(b);
            Model.Ranges = b.Ranges;
            return this;
        }

        /// <summary>
        /// <see cref="BulletGraphModel.RangeToolTipTemplate"/>.
        /// </summary>
        /// <param name="tooltipTemplate">if using jQuery templating, sets the template name to use for the ranges tooltip.</param>
        /// <returns>self</returns>
        public LinearGauge<T> RangeTooltipTemplate(string tooltipTemplate)
        {
            this.Model.RangeToolTipTemplate = tooltipTemplate;
            return this;
        }

		/// <summary>
		/// <see cref="BulletGraphModel.Width"/>.
		/// </summary>
		/// <param name="width">The width.</param>
		/// <returns>self</returns>
		public LinearGauge<T> Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// <see cref="BulletGraphModel.Height"/>.
		/// </summary>
		/// <param name="height">The height.</param>
		/// <returns>self</returns>
		public LinearGauge<T> Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		/// <summary>
		/// <see cref="ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events">Dictionary of linear gauge events</param>
		/// <returns></returns>
		public LinearGauge<T> ClientEvents(Dictionary<string, string> events)
		{
			this.Model.ClientEvents = events;
			return this;
		}

		#region Render
		/// <summary>
		/// Render the linear gauge widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>Html String</returns>
		public HtmlString Render()
		{
			return new HtmlString(new LinearGaugeRenderer(this._helper, this.Model).Render());
		}
		#endregion
	}
}
