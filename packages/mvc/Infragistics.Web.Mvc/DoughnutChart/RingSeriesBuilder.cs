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
    /// Provides a fluent interface for adding various series to a chart.
    /// </summary>
    /// <typeparam name="T">The type of the items in the data source.</typeparam>
    public class RingSeriesBuilder<T>
        where T : class
    {
        private List<RingSeriesBaseModel> _series = new List<RingSeriesBaseModel>();

        /// <summary>
        /// Gets the series that have been collected to add to chart.
        /// </summary>
        public List<RingSeriesBaseModel> Series
        {
            get
            {
                return _series;
            }
        }

        private TSeries WithType<TSeries, J>(string name)
            where TSeries : RingSeriesBaseBase<J>, new()
        {
            var series = new TSeries();
            _series.Add(series.SeriesModel);
            series.SeriesModel.Name = name;
            return series;
        }

        /// <summary>
        /// Creates an ring series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RingSeries<J> Ring<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<RingSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an ring series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RingSeries<T> Ring(string name)
        {
            return WithType<RingSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a hierarchical ring series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public HierarchicalRingSeries<J> HierarchicalRing<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<HierarchicalRingSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an hierarchical ring series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public HierarchicalRingSeries<T> HierarchicalRing(string name)
        {
            return WithType<HierarchicalRingSeries<T>, T>(name);
        }
    }
}