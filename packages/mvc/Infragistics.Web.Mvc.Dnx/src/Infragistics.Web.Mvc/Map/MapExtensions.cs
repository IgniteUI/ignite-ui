#region usings
using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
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
        /// Setup main properties of the map and databind
        /// </summary>
        /// <param name="mapModel"></param>
        /// <returns></returns>
        private HtmlString SetupMap(MapModel mapModel)
        {
            mapModel.DataBind();
            MapRenderer renderer = new MapRenderer(this.Helper, mapModel);
            return new HtmlString(renderer.Render());
        }
        #endregion

        /// <summary>
        /// Accepts a model class and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="mapModel"></param>
        /// <returns></returns>
        public HtmlString Map(string id, MapModel mapModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (mapModel == null)
                throw new System.ArgumentNullException("mapModel");

            mapModel.ID = id;
            return SetupMap(mapModel);
        }


        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="mapModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Map(MapModel mapModel, IDictionary<string, object> htmlAttributes)
        {
            if (mapModel == null)
                throw new System.ArgumentNullException("mapModel");

            mapModel.HtmlAttributes = htmlAttributes;
            return this.SetupMap(mapModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="mapModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Map(MapModel mapModel, object htmlAttributes)
        {
            if (mapModel == null)
                throw new System.ArgumentNullException("mapModel");

            mapModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return this.SetupMap(mapModel);
        }

        /// <summary>
        /// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="mapModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Map(string id, MapModel mapModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (mapModel == null)
                throw new System.ArgumentNullException("mapModel");

            mapModel.ID = id;
            mapModel.HtmlAttributes = htmlAttributes;
            return this.SetupMap(mapModel);
        }

        /// <summary>
        /// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="mapModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Map(string id, MapModel mapModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (mapModel == null)
                throw new System.ArgumentNullException("mapModel");

            mapModel.ID = id;
            mapModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return this.SetupMap(mapModel);
        }

        /// <summary>
        /// Creates a map using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <returns>The map wrapper.</returns>
        public Map<T> Map<T>()
            where T: class
        {
            return new Map<T>(this.Helper);
        }

        /// <summary>
        /// Creates a map using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="dataSource">The data source to associate with the map.</param>
        /// <returns>The map wrapper.</returns>
        public Map<T> Map<T>(IQueryable<T> dataSource)
            where T : class
        {
            var ret = new Map<T>(this.Helper);
            ret.Model.DataSource = dataSource;
            return ret;
        }

        /// <summary>
        /// Creates a map using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="htmlAttributes"></param>
        /// <returns>The map wrapper.</returns>
        public Map<T> Map<T>(IDictionary<string, object> htmlAttributes)
            where T : class
        {
            return new Map<T>(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a map using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="htmlAttributes"></param>
        /// <returns>The map wrapper.</returns>
        public Map<T> Map<T>(object htmlAttributes)
            where T : class
        {
            return new Map<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }

        /// <summary>
        /// Creates a map using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="dataSource">The data source to associate with the map.</param>
        /// <param name="htmlAttributes"></param>
        /// <returns>The map wrapper.</returns>
        public Map<T> Map<T>(IQueryable<T> dataSource, IDictionary<string, object> htmlAttributes)
            where T : class
        {
            var ret = new Map<T>(this.Helper);
            ret.Model.DataSource = dataSource;
            ret.Model.HtmlAttributes = htmlAttributes;
            return ret;
        }


        /// <summary>
        /// Creates a map using a fluent interface.
        /// </summary>
        /// <typeparam name="T">The Type of the items in the data source.</typeparam>
        /// <param name="dataSource">The data source to associate with the map.</param>
        /// <param name="htmlAttributes"></param>
        /// <returns>The map wrapper.</returns>
        public Map<T> Map<T>(IQueryable<T> dataSource, object htmlAttributes)
            where T : class
        {
            var ret = new Map<T>(this.Helper);
            ret.Model.DataSource = dataSource;
            ret.Model.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return ret;
        }

        /// <summary>
        /// Creates a map using a fluent interface.
        /// </summary>
        /// <returns>The map wrapper.</returns>
        public Map<object> Map()
        {
            return new Map<object>(this.Helper);
        }


    }
}