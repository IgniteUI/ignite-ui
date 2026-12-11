#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Reflection;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewDataSourceActionAttribute
    /// <summary>
    /// this is an attribute class which extends the mvc FilterAttribute. It should be put on top of the controller method
    /// that should return JSON (even though in the user code it will return Action Result).
    /// The idea of this filter is to transform the ActionResult into a JsonResult instance, taking into account all Request params
    /// such as paging, sorting, and filtering. Since MVC doesn't have ViewState, we will need to infer all the features from the request itself, that's 
    /// the only information we have regarding any previous state. 
    /// </summary>
    public class ListViewDataSourceActionAttribute : FilterAttribute, IActionFilter
    {
        #region Implementation of the MVC Filter
        /// <summary>
        /// intercepts the controller call, and transforms the action result into a json result. 
        /// </summary>
        /// <param name="filterContext"></param>
        public void OnActionExecuted(ActionExecutedContext filterContext)
        {
            if (AjaxRequestExtensions.IsAjaxRequest(filterContext.HttpContext.Request))
            {

                // since this is MVC and we don't have any info about the View, we are going to assume everything is passed in the request
                // such as paging, sorting, filtering information

                //filterContext.Controller.
                // return "type" should be JSON
                // the line below will invoke DataBind, and then create the JSON result 
                //filterContext.Result = model.GetData();
                IQueryable q = filterContext.Controller.ViewData.Model as IQueryable;
                InternalListViewModel model = new InternalListViewModel();
                // we need to construct the features based on query string
                //model.Features = this.InferFeatures(HttpContext.Current.Request.QueryString);
                NameValueCollection queryString = filterContext.HttpContext.Request.QueryString;
                if (queryString["layout"] == null)
                {
                    model.Features = ListViewDataSourceActionAttribute.InferFeatures(queryString);
                } // otherwise it will be processed later when layout are generated in the list internally 

                model.DataSource = q;
                if (filterContext.Controller.ViewData["GenerateCompactJSONResponse"] != null && ((bool)filterContext.Controller.ViewData["GenerateCompactJSONResponse"]) == false)
                {
                    model.GenerateCompactJSONResponse = false;
                }
               // model.DataBind();
                // create JSON, assuming that all records from the IQueryable type will be included as columns
                filterContext.Result = model.GetData();
            }
        }
        /// <summary>
        /// implementation of the ActionExecuting event 
        /// </summary>
        /// <param name="filterContext"></param>
        public void OnActionExecuting(ActionExecutingContext filterContext)
        {

        }
        #endregion //Implementation of the MVC Filter

        #region InferFeatures
        /// <summary>
        /// infers enabled list view features based on request params and values
        /// </summary>
        /// <param name="queryString"></param>
        /// <returns></returns>
        public static List<ListViewFeature> InferFeatures(NameValueCollection queryString)
        {
			List<ListViewFeature> features = new List<ListViewFeature>();
			bool addedSorting = false, addedFiltering = false;

            foreach (string key in queryString.Keys)
            {
				if (!addedSorting && key != null && key.StartsWith(ListViewSorting.DEFAULT_SORT_KEY))
                {
					features.Add(new ListViewSorting());
					addedSorting = true;
                    continue;
                }

				if (!addedFiltering && key != null && key.StartsWith(ListViewFiltering.DEFAULT_FILTER_KEY))
                {
					features.Add(new ListViewFiltering());
					addedFiltering = true;
                    continue;
                }
            }

            //TODO: generalize this to be more encapsulated and generic, so that i don't refer directly to the feature type here such as
			// ListViewLoadOnDemand and ListViewSorting
			if (queryString[ListViewLoadOnDemand.PAGE_SIZE_KEY] != null && queryString[ListViewLoadOnDemand.PAGE_INDEX_KEY] != null)
            {
				features.Add(new ListViewLoadOnDemand());
            }
			if (!addedFiltering && queryString[ListViewFiltering.DEFAULT_ALL_CONDITION_KEY] != null && queryString[ListViewFiltering.DEFAULT_ALL_VALUE_KEY] != null)
			{
				features.Add(new ListViewFiltering());
			}
            return features;
        }
        #endregion //InferFeatures
    }
    #endregion //ListViewDataSourceActionAttribute

    #region InternalListViewModel
    /// <summary>
    /// extension of the ListViewModel which overrides the ToArrays implementation so that it accepts iqueryable and 
    /// assumes all record properties will be serialized
    /// </summary>
    class InternalListViewModel : ListViewModel
    {
        internal override List<object[]> ToArrays(IQueryable queryable)
        {
            List<object[]> result = new List<object[]>();
            Type recType = null;
            foreach (object record in queryable)
            {
                if (recType == null)
                {
                    recType = record.GetType();
                }
                PropertyInfo[] properties = recType.GetProperties();
                object[] r = new object[properties.Length];
                int i = 0;
                foreach (PropertyInfo prop in properties)
                {
                    r[i++] = prop.GetValue(record, null);
                  //  r[i++] = this.GetValueFast(record, recType, prop, null);
                }
                result.Add(r);
            }
            return result;
        }
    }
    #endregion //InternalListViewModel
}