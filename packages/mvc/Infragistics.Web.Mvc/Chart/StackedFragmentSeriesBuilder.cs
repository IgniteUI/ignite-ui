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
	/// Helper for stacked series. 
	/// </summary>
	public class StackedFragmentSeriesBuilder<T>
		where T: class
	{
		  private List<StackedFragmentSeriesModel> _series = new List<StackedFragmentSeriesModel>();
		
		  /// <summary>
        /// Gets the sub series that have been collected to add to series.
        /// </summary>
        public List<StackedFragmentSeriesModel> Series
        {
            get
            {
                return _series;
            }
        }

		  private TSeries WithType<TSeries, J>(string name)
            where TSeries : StackedFragmentSeriesBase<J>, new()
        {
            var series = new TSeries();
            _series.Add(series.SeriesModel);
            series.SeriesModel.Name = name;
            return series;
        }

		  /// <summary>
        /// Creates an area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StackedFragmentSeries<T> Fragment(string name)
        {
            return WithType<StackedFragmentSeries<T>, T>(name);
        }

	}
}