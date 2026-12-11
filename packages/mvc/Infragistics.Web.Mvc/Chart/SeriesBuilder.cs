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
    public class SeriesBuilder<T>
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
        /// Creates an area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AreaSeries<J> Area<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<AreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AreaSeries<T> Area(string name)
        {
            return WithType<AreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a bar series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public BarSeries<J> Bar<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<BarSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a bar series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public BarSeries<T> Bar(string name)
        {
            return WithType<BarSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a column series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ColumnSeries<J> Column<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<ColumnSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a column series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ColumnSeries<T> Column(string name)
        {
            return WithType<ColumnSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a line series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public LineSeries<J> Line<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<LineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a line series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public LineSeries<T> Line(string name)
        {
            return WithType<LineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a point series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PointSeries<J> Point<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<PointSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a point series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PointSeries<T> Point(string name)
        {
            return WithType<PointSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a range area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RangeAreaSeries<J> RangeArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<RangeAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a range area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RangeAreaSeries<T> RangeArea(string name)
        {
            return WithType<RangeAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a range column series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RangeColumnSeries<J> RangeColumn<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<RangeColumnSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a range column series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RangeColumnSeries<T> RangeColumn(string name)
        {
            return WithType<RangeColumnSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a spline area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public SplineAreaSeries<J> SplineArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<SplineAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a spline area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public SplineAreaSeries<T> SplineArea(string name)
        {
            return WithType<SplineAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a spline series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public SplineSeries<J> Spline<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<SplineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a spline series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public SplineSeries<T> Spline(string name)
        {
            return WithType<SplineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a step area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StepAreaSeries<J> StepArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<StepAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a step area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StepAreaSeries<T> StepArea(string name)
        {
            return WithType<StepAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a step line series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StepLineSeries<J> StepLine<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<StepLineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a step line series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StepLineSeries<T> StepLine(string name)
        {
            return WithType<StepLineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a waterfall series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public WaterfallSeries<J> Waterfall<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<WaterfallSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a waterfall series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public WaterfallSeries<T> Waterfall(string name)
        {
            return WithType<WaterfallSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a financial price series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public FinancialPriceSeries<J> Financial<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<FinancialPriceSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a financial series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public FinancialPriceSeries<T> Financial(string name)
        {
            return WithType<FinancialPriceSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a typical price indicator series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public TypicalPriceIndicator<J> TypicalPriceIndicator<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<TypicalPriceIndicator<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a typical price indicator series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public TypicalPriceIndicator<T> TypicalPriceIndicator(string name)
        {
            return WithType<TypicalPriceIndicator<T>, T>(name);
        }

        /// <summary>
        /// Creates a polar area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarAreaSeries<J> PolarArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<PolarAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a polar area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarAreaSeries<T> PolarArea(string name)
        {
            return WithType<PolarAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a polar line series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarLineSeries<J> PolarLine<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<PolarLineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a polar line series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarLineSeries<T> PolarLine(string name)
        {
            return WithType<PolarLineSeries<T>, T>(name);
        }

		  /// <summary>
        /// Creates a polar spline series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarSplineSeries<J> PolarSpline<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<PolarSplineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a polar spline series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarSplineSeries<T> PolarSpline(string name)
        {
            return WithType<PolarSplineSeries<T>, T>(name);
        }

		  /// <summary>
        /// Creates a polar spline series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarSplineAreaSeries<J> PolarSplineArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<PolarSplineAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a polar spline series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarSplineAreaSeries<T> PolarSplineArea(string name)
        {
            return WithType<PolarSplineAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a polar scatter series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarScatterSeries<J> PolarScatter<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<PolarScatterSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a polar scatter series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public PolarScatterSeries<T> PolarScatter(string name)
        {
            return WithType<PolarScatterSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a radial area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RadialAreaSeries<J> RadialArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<RadialAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a radial area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RadialAreaSeries<T> RadialArea(string name)
        {
            return WithType<RadialAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a radial column series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RadialColumnSeries<J> RadialColumn<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<RadialColumnSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a radial column series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RadialColumnSeries<T> RadialColumn(string name)
        {
            return WithType<RadialColumnSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a radial line series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RadialLineSeries<J> RadialLine<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<RadialLineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a radial line series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RadialLineSeries<T> RadialLine(string name)
        {
            return WithType<RadialLineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a radial pie series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RadialPieSeries<J> RadialPie<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<RadialPieSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a radial pie series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public RadialPieSeries<T> RadialPie(string name)
        {
            return WithType<RadialPieSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a scatter series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ScatterSeries<J> Scatter<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<ScatterSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a scatter series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ScatterSeries<T> Scatter(string name)
        {
            return WithType<ScatterSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a scatter line series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ScatterLineSeries<T> ScatterLine(string name)
        {
            return WithType<ScatterLineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a scatter line series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ScatterLineSeries<J> ScatterLine<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<ScatterLineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

		   /// <summary>
        /// Creates a scatter spline series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ScatterSplineSeries<T> ScatterSpline(string name)
        {
            return WithType<ScatterSplineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a scatter spline series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ScatterSplineSeries<J> ScatterSpline<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<ScatterSplineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public StackedAreaSeries<T> StackedArea(string name)
        {
            return WithType<StackedAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StackedAreaSeries<J> StackedArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<StackedAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked bar series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public StackedBarSeries<T> StackedBar(string name)
        {
            return WithType<StackedBarSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked bar series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StackedBarSeries<J> StackedBar<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<StackedBarSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked column series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public StackedColumnSeries<T> StackedColumn(string name)
        {
            return WithType<StackedColumnSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked column series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StackedColumnSeries<J> StackedColumn<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<StackedColumnSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked line series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public StackedLineSeries<T> StackedLine(string name)
        {
            return WithType<StackedLineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked line series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StackedLineSeries<J> StackedLine<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<StackedLineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked spline series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public StackedSplineSeries<T> StackedSpline(string name)
        {
            return WithType<StackedSplineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked spline series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StackedSplineSeries<J> StackedSpline<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<StackedSplineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked spline area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public StackedSplineAreaSeries<T> StackedSplineArea(string name)
        {
            return WithType<StackedSplineAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked spline area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public StackedSplineAreaSeries<J> StackedSplineArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<StackedSplineAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked 100 are series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public Stacked100AreaSeries<T> Stacked100Area(string name)
        {
            return WithType<Stacked100AreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked 100 area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public Stacked100AreaSeries<J> Stacked100Area<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<Stacked100AreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked 100 bar series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public Stacked100BarSeries<T> Stacked100Bar(string name)
        {
            return WithType<Stacked100BarSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked 100 bar series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public Stacked100BarSeries<J> Stacked100Bar<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<Stacked100BarSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked 100 column series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public Stacked100ColumnSeries<T> Stacked100Column(string name)
        {
            return WithType<Stacked100ColumnSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked 100 column series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public Stacked100ColumnSeries<J> Stacked100Column<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<Stacked100ColumnSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked 100 line series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public Stacked100LineSeries<T> Stacked100Line(string name)
        {
            return WithType<Stacked100LineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked 100 line series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public Stacked100LineSeries<J> Stacked100Line<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<Stacked100LineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked 100 spline series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public Stacked100SplineSeries<T> Stacked100Spline(string name)
        {
            return WithType<Stacked100SplineSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked 100 spline series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public Stacked100SplineSeries<J> Stacked100Spline<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<Stacked100SplineSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a stacked 100 spline area series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
		  public Stacked100SplineAreaSeries<T> Stacked100SplineArea(string name)
        {
            return WithType<Stacked100SplineAreaSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a stacked 100 spline area series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public Stacked100SplineAreaSeries<J> Stacked100SplineArea<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<Stacked100SplineAreaSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an absolute volume oscillator indicator series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AbsoluteVolumeOscillatorIndicator<J> AbsoluteVolumeOscillatorIndicator<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<AbsoluteVolumeOscillatorIndicator<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an absolute volume oscillator indicator series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AbsoluteVolumeOscillatorIndicator<T> AbsoluteVolumeOscillatorIndicator(string name)
        {
            return WithType<AbsoluteVolumeOscillatorIndicator<T>, T>(name);
        }

        /// <summary>
        /// Creates an accumulation distribution indicator series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AccumulationDistributionIndicator<J> AccumulationDistributionIndicator<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<AccumulationDistributionIndicator<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an accumulation distribution indicator series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AccumulationDistributionIndicator<T> AccumulationDistributionIndicator(string name)
        {
            return WithType<AccumulationDistributionIndicator<T>, T>(name);
        }

        /// <summary>
        /// Creates an average true range indicator series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AverageTrueRangeIndicator<J> AverageTrueRangeIndicator<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<AverageTrueRangeIndicator<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an average true range indicator series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AverageTrueRangeIndicator<T> AverageTrueRangeIndicator(string name)
        {
            return WithType<AverageTrueRangeIndicator<T>, T>(name);
        }

        /// <summary>
        /// Creates an average directional index indicator series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AverageDirectionalIndexIndicator<J> AverageDirectionalIndexIndicator<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<AverageDirectionalIndexIndicator<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an average directional index indicator series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public AverageDirectionalIndexIndicator<T> AverageDirectionalIndexIndicator(string name)
        {
            return WithType<AverageDirectionalIndexIndicator<T>, T>(name);
        }

        /// <summary>
        /// Creates a bubble series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public BubbleSeries<J> Bubble<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<BubbleSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a bubble series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public BubbleSeries<T> Bubble(string name)
        {
            return WithType<BubbleSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a high density scatter series to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public HighDensityScatterSeries<J> HighDensityScatter<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<HighDensityScatterSeries<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a high density scatter series to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public HighDensityScatterSeries<T> HighDensityScatter(string name)
        {
            return WithType<HighDensityScatterSeries<T>, T>(name);
        }

        /// <summary>
        /// Creates a crosshair layer to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public CrosshairLayer<J> CrosshairLayer<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<CrosshairLayer<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a crosshair layer to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public CrosshairLayer<T> CrosshairLayer(string name)
        {
            return WithType<CrosshairLayer<T>, T>(name);
        }

        /// <summary>
        /// Creates a category highlight layer to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public CategoryHighlightLayer<J> CategoryHighlightLayer<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<CategoryHighlightLayer<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a category highlight layer to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public CategoryHighlightLayer<T> CategoryHighlightLayer(string name)
        {
            return WithType<CategoryHighlightLayer<T>, T>(name);
        }

        /// <summary>
        /// Creates a category item highlight layer to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public CategoryItemHighlightLayer<J> CategoryItemHighlightLayer<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<CategoryItemHighlightLayer<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a category item highlight layer to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public CategoryItemHighlightLayer<T> CategoryItemHighlightLayer(string name)
        {
            return WithType<CategoryItemHighlightLayer<T>, T>(name);
        }

        /// <summary>
        /// Creates a category tooltip layer to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public CategoryToolTipLayer<J> CategoryToolTipLayer<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<CategoryToolTipLayer<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a category tooltip layer to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public CategoryToolTipLayer<T> CategoryToolTipLayer(string name)
        {
            return WithType<CategoryToolTipLayer<T>, T>(name);
        }

        /// <summary>
        /// Creates an item tooltip layer to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the provided data source.</typeparam>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <param name="dataSource">The data source to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ItemToolTipLayer<J> ItemToolTipLayer<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<ItemToolTipLayer<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates an item tooltip layer to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the series.</param>
        /// <returns>A wrapper to fluently build the series.</returns>
        public ItemToolTipLayer<T> ItemToolTipLayer(string name)
        {
            return WithType<ItemToolTipLayer<T>, T>(name);
        }

        /// <summary> /// Creates a BollingerBandWidthIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public BollingerBandWidthIndicator<T> BollingerBandWidthIndicator(string name) { return WithType<BollingerBandWidthIndicator<T>, T>(name); }
        /// <summary> /// Creates a BollingerBandWidthIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public BollingerBandWidthIndicator<J> BollingerBandWidthIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<BollingerBandWidthIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a ChaikinVolatilityIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public ChaikinVolatilityIndicator<T> ChaikinVolatilityIndicator(string name) { return WithType<ChaikinVolatilityIndicator<T>, T>(name); }
        /// <summary> /// Creates a ChaikinVolatilityIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public ChaikinVolatilityIndicator<J> ChaikinVolatilityIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<ChaikinVolatilityIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a ChaikinOscillatorIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public ChaikinOscillatorIndicator<T> ChaikinOscillatorIndicator(string name) { return WithType<ChaikinOscillatorIndicator<T>, T>(name); }
        /// <summary> /// Creates a ChaikinOscillatorIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public ChaikinOscillatorIndicator<J> ChaikinOscillatorIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<ChaikinOscillatorIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a CommodityChannelIndexIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public CommodityChannelIndexIndicator<T> CommodityChannelIndexIndicator(string name) { return WithType<CommodityChannelIndexIndicator<T>, T>(name); }
        /// <summary> /// Creates a CommodityChannelIndexIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public CommodityChannelIndexIndicator<J> CommodityChannelIndexIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<CommodityChannelIndexIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a DetrendedPriceOscillatorIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public DetrendedPriceOscillatorIndicator<T> DetrendedPriceOscillatorIndicator(string name) { return WithType<DetrendedPriceOscillatorIndicator<T>, T>(name); }
        /// <summary> /// Creates a DetrendedPriceOscillatorIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public DetrendedPriceOscillatorIndicator<J> DetrendedPriceOscillatorIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<DetrendedPriceOscillatorIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a EaseOfMovementIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public EaseOfMovementIndicator<T> EaseOfMovementIndicator(string name) { return WithType<EaseOfMovementIndicator<T>, T>(name); }
        /// <summary> /// Creates a EaseOfMovementIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public EaseOfMovementIndicator<J> EaseOfMovementIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<EaseOfMovementIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a FastStochasticOscillatorIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public FastStochasticOscillatorIndicator<T> FastStochasticOscillatorIndicator(string name) { return WithType<FastStochasticOscillatorIndicator<T>, T>(name); }
        /// <summary> /// Creates a FastStochasticOscillatorIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public FastStochasticOscillatorIndicator<J> FastStochasticOscillatorIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<FastStochasticOscillatorIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a ForceIndexIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public ForceIndexIndicator<T> ForceIndexIndicator(string name) { return WithType<ForceIndexIndicator<T>, T>(name); }
        /// <summary> /// Creates a ForceIndexIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public ForceIndexIndicator<J> ForceIndexIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<ForceIndexIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a FullStochasticOscillatorIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public FullStochasticOscillatorIndicator<T> FullStochasticOscillatorIndicator(string name) { return WithType<FullStochasticOscillatorIndicator<T>, T>(name); }
        /// <summary> /// Creates a FullStochasticOscillatorIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public FullStochasticOscillatorIndicator<J> FullStochasticOscillatorIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<FullStochasticOscillatorIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a MarketFacilitationIndexIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public MarketFacilitationIndexIndicator<T> MarketFacilitationIndexIndicator(string name) { return WithType<MarketFacilitationIndexIndicator<T>, T>(name); }
        /// <summary> /// Creates a MarketFacilitationIndexIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public MarketFacilitationIndexIndicator<J> MarketFacilitationIndexIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<MarketFacilitationIndexIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a MassIndexIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public MassIndexIndicator<T> MassIndexIndicator(string name) { return WithType<MassIndexIndicator<T>, T>(name); }
        /// <summary> /// Creates a MassIndexIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public MassIndexIndicator<J> MassIndexIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<MassIndexIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a MedianPriceIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public MedianPriceIndicator<T> MedianPriceIndicator(string name) { return WithType<MedianPriceIndicator<T>, T>(name); }
        /// <summary> /// Creates a MedianPriceIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public MedianPriceIndicator<J> MedianPriceIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<MedianPriceIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a MoneyFlowIndexIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public MoneyFlowIndexIndicator<T> MoneyFlowIndexIndicator(string name) { return WithType<MoneyFlowIndexIndicator<T>, T>(name); }
        /// <summary> /// Creates a MoneyFlowIndexIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public MoneyFlowIndexIndicator<J> MoneyFlowIndexIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<MoneyFlowIndexIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a MovingAverageConvergenceDivergenceIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public MovingAverageConvergenceDivergenceIndicator<T> MovingAverageConvergenceDivergenceIndicator(string name) { return WithType<MovingAverageConvergenceDivergenceIndicator<T>, T>(name); }
        /// <summary> /// Creates a MovingAverageConvergenceDivergenceIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public MovingAverageConvergenceDivergenceIndicator<J> MovingAverageConvergenceDivergenceIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<MovingAverageConvergenceDivergenceIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a NegativeVolumeIndexIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public NegativeVolumeIndexIndicator<T> NegativeVolumeIndexIndicator(string name) { return WithType<NegativeVolumeIndexIndicator<T>, T>(name); }
        /// <summary> /// Creates a NegativeVolumeIndexIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public NegativeVolumeIndexIndicator<J> NegativeVolumeIndexIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<NegativeVolumeIndexIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a OnBalanceVolumeIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public OnBalanceVolumeIndicator<T> OnBalanceVolumeIndicator(string name) { return WithType<OnBalanceVolumeIndicator<T>, T>(name); }
        /// <summary> /// Creates a OnBalanceVolumeIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public OnBalanceVolumeIndicator<J> OnBalanceVolumeIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<OnBalanceVolumeIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a PercentagePriceOscillatorIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public PercentagePriceOscillatorIndicator<T> PercentagePriceOscillatorIndicator(string name) { return WithType<PercentagePriceOscillatorIndicator<T>, T>(name); }
        /// <summary> /// Creates a PercentagePriceOscillatorIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public PercentagePriceOscillatorIndicator<J> PercentagePriceOscillatorIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<PercentagePriceOscillatorIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a PercentageVolumeOscillatorIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public PercentageVolumeOscillatorIndicator<T> PercentageVolumeOscillatorIndicator(string name) { return WithType<PercentageVolumeOscillatorIndicator<T>, T>(name); }
        /// <summary> /// Creates a PercentageVolumeOscillatorIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public PercentageVolumeOscillatorIndicator<J> PercentageVolumeOscillatorIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<PercentageVolumeOscillatorIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a PositiveVolumeIndexIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public PositiveVolumeIndexIndicator<T> PositiveVolumeIndexIndicator(string name) { return WithType<PositiveVolumeIndexIndicator<T>, T>(name); }
        /// <summary> /// Creates a PositiveVolumeIndexIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public PositiveVolumeIndexIndicator<J> PositiveVolumeIndexIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<PositiveVolumeIndexIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a PriceVolumeTrendIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public PriceVolumeTrendIndicator<T> PriceVolumeTrendIndicator(string name) { return WithType<PriceVolumeTrendIndicator<T>, T>(name); }
        /// <summary> /// Creates a PriceVolumeTrendIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public PriceVolumeTrendIndicator<J> PriceVolumeTrendIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<PriceVolumeTrendIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a RateOfChangeAndMomentumIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public RateOfChangeAndMomentumIndicator<T> RateOfChangeAndMomentumIndicator(string name) { return WithType<RateOfChangeAndMomentumIndicator<T>, T>(name); }
        /// <summary> /// Creates a RateOfChangeAndMomentumIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public RateOfChangeAndMomentumIndicator<J> RateOfChangeAndMomentumIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<RateOfChangeAndMomentumIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a RelativeStrengthIndexIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public RelativeStrengthIndexIndicator<T> RelativeStrengthIndexIndicator(string name) { return WithType<RelativeStrengthIndexIndicator<T>, T>(name); }
        /// <summary> /// Creates a RelativeStrengthIndexIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public RelativeStrengthIndexIndicator<J> RelativeStrengthIndexIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<RelativeStrengthIndexIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a SlowStochasticOscillatorIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public SlowStochasticOscillatorIndicator<T> SlowStochasticOscillatorIndicator(string name) { return WithType<SlowStochasticOscillatorIndicator<T>, T>(name); }
        /// <summary> /// Creates a SlowStochasticOscillatorIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public SlowStochasticOscillatorIndicator<J> SlowStochasticOscillatorIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<SlowStochasticOscillatorIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a StandardDeviationIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public StandardDeviationIndicator<T> StandardDeviationIndicator(string name) { return WithType<StandardDeviationIndicator<T>, T>(name); }
        /// <summary> /// Creates a StandardDeviationIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public StandardDeviationIndicator<J> StandardDeviationIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<StandardDeviationIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a StochRSIIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public StochRSIIndicator<T> StochRSIIndicator(string name) { return WithType<StochRSIIndicator<T>, T>(name); }
        /// <summary> /// Creates a StochRSIIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public StochRSIIndicator<J> StochRSIIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<StochRSIIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a TrixIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public TRIXIndicator<T> TrixIndicator(string name) { return WithType<TRIXIndicator<T>, T>(name); }
        /// <summary> /// Creates a TrixIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public TRIXIndicator<J> TrixIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<TRIXIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a UltimateOscillatorIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public UltimateOscillatorIndicator<T> UltimateOscillatorIndicator(string name) { return WithType<UltimateOscillatorIndicator<T>, T>(name); }
        /// <summary> /// Creates a UltimateOscillatorIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public UltimateOscillatorIndicator<J> UltimateOscillatorIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<UltimateOscillatorIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a WeightedCloseIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public WeightedCloseIndicator<T> WeightedCloseIndicator(string name) { return WithType<WeightedCloseIndicator<T>, T>(name); }
        /// <summary> /// Creates a WeightedCloseIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public WeightedCloseIndicator<J> WeightedCloseIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<WeightedCloseIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a WilliamsPercentRIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public WilliamsPercentRIndicator<T> WilliamsPercentRIndicator(string name) { return WithType<WilliamsPercentRIndicator<T>, T>(name); }
        /// <summary> /// Creates a WilliamsPercentRIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public WilliamsPercentRIndicator<J> WilliamsPercentRIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<WilliamsPercentRIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a BollingerBandsOverlay series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public BollingerBandsOverlay<T> BollingerBandsOverlay(string name) { return WithType<BollingerBandsOverlay<T>, T>(name); }
        /// <summary> /// Creates a BollingerBandsOverlay series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public BollingerBandsOverlay<J> BollingerBandsOverlay<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<BollingerBandsOverlay<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a PriceChannelOverlay series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public PriceChannelOverlay<T> PriceChannelOverlay(string name) { return WithType<PriceChannelOverlay<T>, T>(name); }
        /// <summary> /// Creates a PriceChannelOverlay series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public PriceChannelOverlay<J> PriceChannelOverlay<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<PriceChannelOverlay<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }
        /// <summary> /// Creates a CustomIndicator series to add to the chart./// </summary>/// <param name='name'>The unique name to associate with the series.</param>/// <returns>A wrapper to fluently build the series.</returns>
        public CustomIndicator<T> CustomIndicator(string name) { return WithType<CustomIndicator<T>, T>(name); }
        /// <summary> /// Creates a CustomIndicator series to add to the chart. /// </summary> /// <typeparam name='J'>The type of the items in the provided data source.</typeparam> /// <param name='name'>The unique name to associate with the series.</param> /// <param name='dataSource'>The data source to associate with the series.</param> /// <returns>A wrapper to fluently build the series.</returns>
        public CustomIndicator<J> CustomIndicator<J>(string name, IQueryable<J> dataSource) where J : class { var ret = WithType<CustomIndicator<J>, J>(name); ret.Model.DataSource = dataSource; return ret; }

    }
}