#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;


using System.Reflection;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Filters;
using System.Threading.Tasks;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region BaseGridFeatureFactory
    /// <summary>
    /// Base Grid feature factory class - exposes a method which instantiates grid feature by feature name(like "filtering", "sorting", "paging", etc.)
    /// </summary>
    public abstract class BaseGridFeatureFactory
    {
        /// <summary>
        /// Creates the grid feature instance by featureName
        /// </summary>
        /// <param name="featureName">Name of the feature.</param>
        /// <returns></returns>
        public abstract GridFeature CreateGridFeatureInstance(string featureName);
    }
    #endregion //BaseGridFeatureFactory
    #region GridFeatureFactory
    /// <summary>
    /// The Grid factory is used to create specific(for the grid) feature instance. Usually instance of this class is used in GridDataSourceActionAttribute for creating feature instances according to the query string parameters
    /// (Example: For Grid - it instantiates GridFiltering, GridPaging, GridSummaries, etc.)
    /// </summary>
    public class GridFeatureFactory : BaseGridFeatureFactory
    {
        // implementation of the Factory design pattern
        /// <summary>
        /// Creates instance of GridFeature(e.g. if feature name is paging creates GridPaging, filtering - GridFiltering, etc.)
        /// </summary>
        /// <param name="featureName">Name of the feature.</param>
        /// <returns></returns>
        public override GridFeature CreateGridFeatureInstance(string featureName)
        {
            GridFeature feature = null;
            switch (featureName)
            {
                case "paging":
                    feature = new GridPaging();
                    break;
                case "sorting":
                    feature = new GridSorting();
                    break;
                case "summaries":
                    feature = new GridSummaries();
                    break;
                case "filtering":
                    feature = new GridFiltering();
                    break;
                case "groupby":
                    feature = new GridGroupBy();
                    break;
            }
            return feature;
        }
    }
    #endregion//GridFeatureFactory
    #region GridDataSourceActionAttribute
    /// <summary>
    /// this is an attribute class which extends the mvc FilterAttribute. It should be put on top of the controller method
    /// that should return JSON (even though in the user code it will return Action Result).
    /// The idea of this filter is to transform the ActionResult into a JsonResult instance, taking into account all Request params
    /// such as paging, sorting, and filtering. Since MVC doesn't have ViewState, we will need to infer all the features from the request itself, that's 
    /// the only information we have regarding any previous state. 
    /// </summary>
    public class GridDataSourceActionAttribute : ActionFilterAttribute
    {



        #region Virtual Methods
        /// <summary>
        /// Instantiate grid model
        /// </summary>
        /// <returns></returns>
        internal virtual GridModel InstantiateGridModel()
        {

            return new InternalGridModel();
        }
        internal virtual GridModel InstantiateGridModel(HttpContext context)
        {
            return new InternalGridModel(context);
        }
        /// <summary>
        /// infers enabled grid features based on request parameters
        /// </summary>
        /// <param name="queryString"></param>
        /// <returns></returns>
        internal virtual List<GridFeature> GetFeaturesFromQueryString(IQueryCollection queryString)
        {
            return GridDataSourceActionAttribute.InferFeatures(queryString);
        }
        /// <summary>
        /// Sets the model properties from query string.
        /// </summary>
        /// <param name="model">The model.</param>
        /// <param name="queryString">The query string.</param>
        internal virtual void SetModelPropertiesFromQueryString(GridModel model, IQueryCollection queryString)
        {

        }
        #endregion
        #region Implementation of the MVC Filter
        /// <summary>
        /// intercepts the controller call, and transforms the action result into a json result.
        /// </summary>
        /// <param name="filterContext"></param>
        /// <param name="next"></param>
        /// <returns></returns>
        public override async Task OnActionExecutionAsync(ActionExecutingContext filterContext, ActionExecutionDelegate next)
        {
            var resultContext = await next();
            var result = resultContext.Result as ViewResult;

            if (AjaxRequestExtensions.IsAjaxRequest(filterContext.HttpContext.Request))
            {

                GridModel model = this.InstantiateGridModel(filterContext.HttpContext);
                // since this is MVC and we don't have any info about the View, we are going to assume everything is passed in the request
                // such as paging, sorting, filtering information

                //filterContext.Controller.
                // return "Type" should be JSON
                // the line below will invoke DataBind, and then create the JSON result 
                //filterContext.Result = model.GetData();
                if (typeof(System.Data.DataTable).IsAssignableFrom(result.ViewData.Model.GetType()))
                {
                    model.DataSource = result.ViewData.Model as System.Data.DataTable;
                }
                else if (typeof(System.Data.DataSet).IsAssignableFrom(result.ViewData.Model.GetType()))
                {
                    model.DataSource = result.ViewData.Model as System.Data.DataSet;
                }
                else
                {
                    model.DataSource = result.ViewData.Model as IQueryable;
                }

                // we need to construct the features based on query string
                //model.Features = this.InferFeatures(HttpContext.Current.Request.QueryString);
                IQueryCollection queryString = await DataUtils.GetQueryString(filterContext.HttpContext);
                this.SetModelPropertiesFromQueryString(model, queryString);
                /* L.A. 25 June 2012 Fixed bug #115415 Because of performance reason AutoGenerateLayouts is by default set to false
                 * However, we need to guess the grid Type - flat or hierarchical in case of Ajax call
                 * and set the AutoGenerateLayouts=TRUE for hierarchical grid
                 * dbdepth is a parameter used only in that case.
                */
                if (queryString.ContainsKey("dbdepth"))
                {
                    model.AutoGenerateLayouts = true;
                }
                if (queryString["layout"].Count == 0)
                {
                    model.Features = this.GetFeaturesFromQueryString(queryString);
                } // otherwise it will be processed later when layout are generated in the grid internally 
                  // L.A. 10 August 2012 Fixing bugs #118643, #117764
                if (queryString["pk"].ToString() != null)
                {
                    model.PrimaryKey = queryString["pk"];
                }
                Controller controller = (Controller)filterContext.Controller;
                if (controller.ViewData["GenerateCompactJSONResponse"] != null && ((bool)controller.ViewData["GenerateCompactJSONResponse"]) == false)
                {
                    model.GenerateCompactJSONResponse = false;
                }
                // model.DataBind();
                // create JSON, assuming that all records from the IQueryable Type will be included as columns
                resultContext.Result = await model.GetDataAsync(filterContext.HttpContext);
            }
        }

        /// <summary>
        /// implementation of the ActionExecuting event 
        /// </summary>
        /// <param name="filterContext"></param>
        public override void OnActionExecuting(ActionExecutingContext filterContext)
        {

        }
        #endregion //Implementation of the MVC Filter

        /// <summary>
        /// Check whether feature(specified by feature name) exists in list of grid features. If not - add it in the list.
        /// </summary>
        /// <param name="listFeatures">The list features.</param>
        /// <param name="featureName">Name of the feature.</param>
        /// <param name="gridFeatureFactory">The grid feature factory used to instantiate grid feature by feature name.</param>
        static void CheckExistAndAddGridFeature(List<GridFeature> listFeatures,
                                        string featureName,
                                        BaseGridFeatureFactory gridFeatureFactory)
        {
            if (string.IsNullOrEmpty(featureName))
            {
                return;
            }
            featureName = featureName.ToLower();
            int count = listFeatures.Where(f => f.Name.ToLower() == featureName).Count();
            // there is already feature with such name in the listFeatures
            if (count > 0)
            {
                return;
            }
            GridFeature feature = gridFeatureFactory.CreateGridFeatureInstance(featureName);
            if (feature == null)
            {
                return;
            }
            listFeatures.Add(feature);
        }

        #region InferFeatures
        /// <summary>
        /// infers enabled grid features based on request params and values. GridFeatures are instantiated from the passed parameter gridFeatureFactory.
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="gridFeatureFactory">Optioonal parameter. If not passed it is used instance of GridFeatureFactory</param>
        /// <returns></returns>
        public static List<GridFeature> InferFeatures(IQueryCollection queryString, BaseGridFeatureFactory gridFeatureFactory = null)
        {
            List<GridFeature> features = new List<GridFeature>();
            if (gridFeatureFactory == null)
            {
                gridFeatureFactory = new GridFeatureFactory();
            }
            foreach (string key in queryString.Keys)
            {
                if (key != null && key.StartsWith(GridSorting.DEFAULT_SORT_KEY))
                {
                    GridDataSourceActionAttribute.CheckExistAndAddGridFeature(features, "sorting", gridFeatureFactory);
                    GridDataSourceActionAttribute.CheckExistAndAddGridFeature(features, "groupby", gridFeatureFactory);
                    continue;
                }

                if (key != null && key.StartsWith(GridFiltering.DEFAULT_FILTER_KEY))
                {
                    //M.K.Fix for issue with TreeGridDataSource action and filtering
                    GridDataSourceActionAttribute.CheckExistAndAddGridFeature(features, "filtering", gridFeatureFactory);
                    continue;
                }

                if (key != null && key.StartsWith(GridSummaries.DEFAULT_SUMMARIES_KEY))
                {
                    GridDataSourceActionAttribute.CheckExistAndAddGridFeature(features, "summaries", gridFeatureFactory);
                    continue;
                }
            }

            //TODO: generalize this to be more encapsulated and generic, so that i don't refer directly to the feature Type here such as
            // GridPaging and GridSorting
            if (queryString[GridPaging.PAGE_SIZE_KEY].Count != 0 && queryString[GridPaging.PAGE_INDEX_KEY].Count != 0)
            {
                GridDataSourceActionAttribute.CheckExistAndAddGridFeature(features, "paging", gridFeatureFactory);
            }
            return features;
        }
        #endregion //InferFeatures
    }
    #endregion //GridDataSourceActionAttribute

    #region InternalGridModel
    /// <summary>
    /// extension of the GridModel which overrides the ToArrays implementation so that it accepts iqueryable and 
    /// assumes all record properties will be serialized
    /// </summary>
    class InternalGridModel : GridModel
    {
        public InternalGridModel()
        {

        }
        public InternalGridModel(HttpContext context) : base(context)
        {

        }
        internal override List<object[]> ToArrays(IQueryable queryable)
        {
            return DataUtils.QueryableToArrays(queryable);
        }
    }
    #endregion //InternalGridModel
}