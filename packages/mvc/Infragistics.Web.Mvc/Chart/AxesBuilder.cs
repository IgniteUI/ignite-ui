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
    /// Provides a fluent interface for adding various axes to a chart.
    /// </summary>
    /// <typeparam name="T">The type of the items in the data source.</typeparam>
    public class AxesBuilder<T>
        where T : class
    {
        private List<AxisModel> _axes = new List<AxisModel>();

        /// <summary>
        /// Gets the axes that have been collected to add to chart.
        /// </summary>
        public List<AxisModel> Axes
        {
            get
            {
                return _axes;
            }
        }

        /// <summary>
        /// Creates a category x axis to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the data source.</typeparam>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <param name="dataSource">The data source to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public CategoryXAxis<J> CategoryX<J>(string name, IQueryable<J> dataSource)
            where J: class
        {
            var ret = WithType<CategoryXAxis<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a category x axis to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public CategoryXAxis<T> CategoryX(string name)
        {
            return WithType<CategoryXAxis<T>, T>(name);
        }

        /// <summary>
        /// Creates a category y axis to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the data source.</typeparam>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <param name="dataSource">The data source to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public CategoryYAxis<J> CategoryY<J>(string name, IQueryable<J> dataSource)
           where J : class
        {
            var ret = WithType<CategoryYAxis<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a category y axis to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public CategoryYAxis<T> CategoryY(string name)
        {
            return WithType<CategoryYAxis<T>, T>(name);
        }

        /// <summary>
        /// Creates a category datetime x axis to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the data source.</typeparam>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <param name="dataSource">The data source to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public CategoryDateTimeXAxis<J> CategoryDateTimeX<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<CategoryDateTimeXAxis<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a category datetime x axis to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public CategoryDateTimeXAxis<T> CategoryDateTimeX(string name)
        {
            return WithType<CategoryDateTimeXAxis<T>, T>(name);
        }

        /// <summary>
        /// Creates a numeric y axis to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the data source.</typeparam>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <param name="dataSource">The data source to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public NumericYAxis<J> NumericY<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<NumericYAxis<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a numeric y axis to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public NumericYAxis<T> NumericY(string name)
        {
            return WithType<NumericYAxis<T>, T>(name);
        }

        /// <summary>
        /// Creates a numeric x axis to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the data source.</typeparam>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <param name="dataSource">The data source to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public NumericXAxis<J> NumericX<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<NumericXAxis<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a numeric x axis to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public NumericXAxis<T> NumericX(string name)
        {
            return WithType<NumericXAxis<T>, T>(name);
        }

        /// <summary>
        /// Creates a category angle axis to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the data source.</typeparam>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <param name="dataSource">The data source to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public CategoryAngleAxis<J> CategoryAngle<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<CategoryAngleAxis<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a category angle axis to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public CategoryAngleAxis<T> CategoryAngle(string name)
        {
            return WithType<CategoryAngleAxis<T>, T>(name);
        }

        /// <summary>
        /// Creates a numeric angle axis to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the data source.</typeparam>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <param name="dataSource">The data source to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public NumericAngleAxis<J> NumericAngle<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<NumericAngleAxis<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a numeric angle axis to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public NumericAngleAxis<T> NumericAngle(string name)
        {
            return WithType<NumericAngleAxis<T>, T>(name);
        }

        /// <summary>
        /// Creates a numeric radius axis to add to the chart.
        /// </summary>
        /// <typeparam name="J">The type of the items in the data source.</typeparam>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <param name="dataSource">The data source to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public NumericRadiusAxis<J> NumericRadius<J>(string name, IQueryable<J> dataSource)
            where J : class
        {
            var ret = WithType<NumericRadiusAxis<J>, J>(name);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a numeric radius axis to add to the chart.
        /// </summary>
        /// <param name="name">The unique name to associate with the axis.</param>
        /// <returns>A wrapper to fluently build the axis.</returns>
        public NumericRadiusAxis<T> NumericRadius(string name)
        {
            return WithType<NumericRadiusAxis<T>, T>(name);
        }

        private TAxis WithType<TAxis, J>(string name)
            where TAxis : AxisBase<J>, new()
        {
            var axis = new TAxis();
            _axes.Add(axis.AxisModel);
            axis.AxisModel.Name = name;
            return axis;
        }
    }
}