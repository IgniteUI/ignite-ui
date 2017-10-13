#region usings
using System;
using System.Collections.Generic;
using System.Linq;

using System.IO;
using System.Text;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
#endregion //usings

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{


    /// <summary>
    /// HTML Helper extension methods 
	/// </summary>
	#if MOBILE
    public partial class InfragisticsMobileSuite<TModel>
	#else
	public partial class InfragisticsSuite<TModel>
	#endif
    {
        #region Private Methods
        /// <summary>
        /// Setup main properties of the chart and databind
        /// </summary>
        /// <param name="dataChartModel"></param>
        /// <returns></returns>
        private HtmlString SetupChart(DataChartModel dataChartModel)
        {
            dataChartModel.DataBind();
            DataChartRenderer renderer = new DataChartRenderer(this.Helper, dataChartModel);
            return  new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Setup main properties of the chart and databind
        /// </summary>
        /// <param name="pieChartModel"></param>
        /// <returns></returns>
        private HtmlString SetupPieChart(PieChartModel pieChartModel)
        {
            pieChartModel.DataBind();
            PieChartRenderer renderer = new PieChartRenderer(this.Helper, pieChartModel);
            return new HtmlString(renderer.Render());
        }
        #endregion

        /// <summary>
        /// Accepts a model class and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="dataChartModel"></param>
        /// <returns></returns>
        public HtmlString DataChart(string id, DataChartModel dataChartModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (dataChartModel == null)
                throw new System.ArgumentNullException("dataChartModel");
            
            dataChartModel.ID = id;
            return SetupChart(dataChartModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="dataChartModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString DataChart(DataChartModel dataChartModel, IDictionary<string, object> htmlAttributes)
        {
            if (dataChartModel == null)
                throw new System.ArgumentNullException("dataChartModel");

            dataChartModel.HtmlAttributes = htmlAttributes;
            return this.SetupChart(dataChartModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="dataChartModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString DataChart(DataChartModel dataChartModel, object htmlAttributes)
        {
            if (dataChartModel == null)
                throw new System.ArgumentNullException("dataChartModel");

            dataChartModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return this.SetupChart(dataChartModel);
        }

        /// <summary>
        /// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="dataChartModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString DataChart(string id, DataChartModel dataChartModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (dataChartModel == null)
                throw new System.ArgumentNullException("dataChartModel");

            dataChartModel.ID = id;
            dataChartModel.HtmlAttributes = htmlAttributes;
            return this.SetupChart(dataChartModel);
        }

        /// <summary>
        /// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="dataChartModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString DataChart(string id, DataChartModel dataChartModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (dataChartModel == null)
                throw new System.ArgumentNullException("dataChartModel");

            dataChartModel.ID = id;
            dataChartModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return this.SetupChart(dataChartModel);
        }

        /// <summary>
        /// Creates a chart using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <returns>The chart wrapper.</returns>
        public DataChart<T> DataChart<T>()
            where T: class
        {
            return new DataChart<T>(this.Helper);
        }

        /// <summary>
        /// Creates a chart using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="dataSource">The data source to associate with the chart.</param>
        /// <returns>The chart wrapper.</returns>
        public DataChart<T> DataChart<T>(IQueryable<T> dataSource)
            where T : class
        {
            var ret = new DataChart<T>(this.Helper);
            ret.Model.DataSource = dataSource;
            return ret;
        }


        /// <summary>
        /// Creates a data chart using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="htmlAttributes"></param>
        /// <returns>The data chart wrapper.</returns>
        public DataChart<T> DataChart<T>(IDictionary<string, object> htmlAttributes)
            where T : class
        {
            return new DataChart<T>(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a data chart using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="htmlAttributes"></param>
        /// <returns>The data chart wrapper.</returns>
        public DataChart<T> DataChart<T>(object htmlAttributes)
            where T : class
        {
            return new DataChart<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }

        /// <summary>
        /// Creates a data chart using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="dataSource">The data source to associate with the data chart.</param>
        /// <param name="htmlAttributes"></param>
        /// <returns>The data chart wrapper.</returns>
        public DataChart<T> DataChart<T>(IQueryable<T> dataSource, IDictionary<string, object> htmlAttributes)
            where T : class
        {
            var ret = new DataChart<T>(this.Helper);
            ret.Model.DataSource = dataSource;
            ret.Model.HtmlAttributes = htmlAttributes;
            return ret;
        }


        /// <summary>
        /// Creates a data chart using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="dataSource">The data source to associate with the data chart.</param>
        /// <param name="htmlAttributes"></param>
        /// <returns>The data chart wrapper.</returns>
        public DataChart<T> DataChart<T>(IQueryable<T> dataSource, object htmlAttributes)
            where T : class
        {
            var ret = new DataChart<T>(this.Helper);
            ret.Model.DataSource = dataSource;
            ret.Model.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return ret;
        }

        /// <summary>
        /// Creates a chart using a fluent interface.
        /// </summary>
        /// <returns>The chart wrapper.</returns>
        public DataChart<object> DataChart()
        {
            return new DataChart<object>(this.Helper);
        }



        /// <summary>
        /// Accepts a model class and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="pieChartModel"></param>
        /// <returns></returns>
        public HtmlString PieChart(string id, PieChartModel pieChartModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (pieChartModel == null)
                throw new System.ArgumentNullException("pieChartModel");

            pieChartModel.ID = id;
            return SetupPieChart(pieChartModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="pieChartModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString PieChart(PieChartModel pieChartModel, IDictionary<string, object> htmlAttributes)
        {
            if (pieChartModel == null)
                throw new System.ArgumentNullException("pieChartModel");

            pieChartModel.HtmlAttributes = htmlAttributes;
            return this.SetupPieChart(pieChartModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="pieChartModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString PieChart(PieChartModel pieChartModel, object htmlAttributes)
        {
            if (pieChartModel == null)
                throw new System.ArgumentNullException("pieChartModel");

            pieChartModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return this.SetupPieChart(pieChartModel);
        }

        /// <summary>
        /// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="pieChartModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString PieChart(string id, PieChartModel pieChartModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (pieChartModel == null)
                throw new System.ArgumentNullException("pieChartModel");

            pieChartModel.ID = id;
            pieChartModel.HtmlAttributes = htmlAttributes;
            return this.SetupPieChart(pieChartModel);
        }

        /// <summary>
        /// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="pieChartModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString PieChart(string id, PieChartModel pieChartModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (pieChartModel == null)
                throw new System.ArgumentNullException("pieChartModel");

            pieChartModel.ID = id;
            pieChartModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return this.SetupPieChart(pieChartModel);
        }

        /// <summary>
        /// Constructs a pie chart with the provided data source.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <returns>The wrapper to configure the pie chart.</returns>
        public PieChart<T> PieChart<T>()
             where T : class
        {
            return new PieChart<T>(this.Helper);
        }

        /// <summary>
        /// Creates a chart using a fluent interface.
        /// </summary>
        /// <returns>The pie chart wrapper.</returns>
        public PieChart<object> PieChart()
        {
            return new PieChart<object>(this.Helper);
        }

        /// <summary>
        /// Constructs a pie chart with the provided data source.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="dataSource">The data source to associate with the pie chart.</param>
        /// <returns>The wrapper to configure the pie chart.</returns>
        public PieChart<T> PieChart<T>(IQueryable<T> dataSource)
    where T : class
        {
            var ret = new PieChart<T>(this.Helper);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a pie chart using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="htmlAttributes"></param>
        /// <returns>The pie chart wrapper.</returns>
        public PieChart<T> PieChart<T>(IDictionary<string, object> htmlAttributes)
            where T : class
        {
            return new PieChart<T>(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a pie chart using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns>The pie chart wrapper.</returns>
        public PieChart<T> PieChart<T>(object htmlAttributes)
            where T : class
        {
            return new PieChart<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }

        /// <summary>
        /// Creates a pie chart using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="dataSource">The data source to associate with the pie chart.</param>
        /// <param name="htmlAttributes"></param>
        /// <returns>The pie chart wrapper.</returns>
        public PieChart<T> PieChart<T>(IQueryable<T> dataSource, IDictionary<string, object> htmlAttributes)
            where T : class
        {
            var ret = new PieChart<T>(this.Helper);
            ret.Model.DataSource = dataSource;
            ret.Model.HtmlAttributes = htmlAttributes;
            return ret;
        }


        /// <summary>
        /// Creates a pie chart using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="dataSource">The data source to associate with the pie chart.</param>
        /// <param name="htmlAttributes"></param>
        /// <returns>The pie chart wrapper.</returns>
        public PieChart<T> PieChart<T>(IQueryable<T> dataSource, object htmlAttributes)
            where T : class
        {
            var ret = new PieChart<T>(this.Helper);
            ret.Model.DataSource = dataSource;
            ret.Model.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return ret;
        }

    }
}