using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	 /// <summary>
    /// A wrapper for configuring a series with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The Type of the items in the data source.</typeparam>
    public abstract class StackedFragmentSeriesBase<T>
    {
        /// <summary>
        /// The model for storing configuration information for the series.
        /// </summary>
        public abstract StackedFragmentSeriesModel SeriesModel { get; }
    }

	///<summary>
	///wrapper around StackedFragmentSeriesModel class
	///</summary>
	public partial class StackedFragmentSeries<T>
		: StackedFragmentSeriesBase<T>
		where T : class
	{
		  private StackedFragmentSeriesModel _model = new StackedFragmentSeriesModel();

        /// <summary>
        /// The model for storing configuration information for the series.
        /// </summary>
        public StackedFragmentSeriesModel Model { get { return _model; } }

		  /// <summary>
		  /// Gets model
		  /// </summary>
		  public override StackedFragmentSeriesModel SeriesModel
		  {
			  get { return Model; }
		  }

        /// <summary>
        /// Sets the series model <see cref="StackedFragmentSeriesModel.Title"/>.
        /// </summary>
        /// <param name="title">Title of the series data.</param>
        /// <returns>self</returns>
        public StackedFragmentSeries<T> Title(string title)
        {
            this.Model.Title = title;
            return (StackedFragmentSeries<T>)this;
        }

        /// <summary>
        /// Sets the series model <see cref="StackedFragmentSeriesModel.ShowTooltip"/>.
        /// </summary>
        /// <param name="showToolTip">if set to <c>true</c> [show tool tip].</param>
        /// <returns>self</returns>
        public StackedFragmentSeries<T> ShowTooltip(bool showToolTip)
        {
            this.Model.ShowTooltip = showToolTip;
            return (StackedFragmentSeries<T>)this;
        }

        /// <summary>
        /// Sets the series model <see cref="StackedFragmentSeriesModel.TooltipTemplate"/>.
        /// </summary>
        /// <param name="tooltipTemplate">if using jQuery templating, sets the template name to use for the tooltip.</param>
        /// <returns>self</returns>
        public StackedFragmentSeries<T> TooltipTemplate(string tooltipTemplate)
        {
            this.Model.TooltipTemplate = tooltipTemplate;
            return (StackedFragmentSeries<T>)this;
        }
	}
}
