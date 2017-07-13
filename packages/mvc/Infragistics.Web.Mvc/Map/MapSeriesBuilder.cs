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
    /// Provides a fluent interface for adding various series to a map.
    /// </summary>
   public class MapSeriesBuilder<T>
        where T : class
    {
        private List<SeriesModel> _series = new List<SeriesModel>();

        /// <summary>
        /// Gets the series that have been collected to add to chart.
        /// </summary>
        public List<SeriesModel> Series
        {
            get
            {
                return _series;
            }
        }

        private TSeries WithType<TSeries, J>(string name)
            where TSeries : SeriesBase<J>, new()
        {
            var series = new TSeries();
            _series.Add(series.SeriesModel);
            series.SeriesModel.Name = name;
            return series;
        }

        /// <summary>
        /// Creates a area Geographic Polyline to add to the map.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicPolylineSeries<J> GeographicPolyline<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<GeographicPolylineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a area Geographic Polyline to add to the map.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicPolylineSeries<T> GeographicPolyline(string name)
        {
            return WithType<GeographicPolylineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a Geographic Scatter Area series to add to the map.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicScatterAreaSeries<J> GeographicScatterArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<GeographicScatterAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a Geographic Scatter Area series to add to the map.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicScatterAreaSeries<T> GeographicScatterArea(string name)
        {
            return WithType<GeographicScatterAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a Geographic Contour Line series to add to the map.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicContourLineSeries<J> GeographicContourLine<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<GeographicContourLineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a Geographic Contour Line series to add to the map.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicContourLineSeries<T> GeographicContourLine(string name)
        {
            return WithType<GeographicContourLineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a Geographic Shape series to add to the map.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicShapeSeries<J> GeographicShape<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<GeographicShapeSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a Geographic Shape series to add to the map.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicShapeSeries<T> GeographicShape(string name)
        {
            return WithType<GeographicShapeSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a Geographic Symbol series to add to the map.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicSymbolSeries<J> GeographicSymbol<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<GeographicSymbolSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a Geographic Symbol series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicSymbolSeries<T> GeographicSymbol(string name)
        {
            return WithType<GeographicSymbolSeries<T>, T>(name);
        }


        /// <summary>
        /// Creates a Geographic Proportional Symbol series to add to the map.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicProportionalSymbolSeries<J> GeographicProportionalSymbol<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<GeographicProportionalSymbolSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a Geographic Proportional Symbol series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicProportionalSymbolSeries<T> GeographicProportionalSymbol(string name)
        {
            return WithType<GeographicProportionalSymbolSeries<T>, T>(name);
        }


        /// <summary>
        /// Creates a Geographic High Density Scatter series to add to the map.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicHighDensityScatterSeries<J> GeographicHighDensityScatter<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<GeographicHighDensityScatterSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an Geographic High Density Scatter series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public GeographicHighDensityScatterSeries<T> GeographicHighDensityScatter(string name)
        {
            return WithType<GeographicHighDensityScatterSeries<T>, T>(name);
        }

    }
}
