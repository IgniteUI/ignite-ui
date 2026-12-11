#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using System.Reflection;

using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.Filters;
#endregion // usings

namespace Infragistics.Web.Mvc
{
	#region TreeGridFeatureFactory
	/// <summary>
	/// The TreeGrid factory class is used to create specific(for the TreeGrid) feature instances. It is used for creating TreeGrid feature instances - like TreeGridPaging, TreeGridFiltering, etc.(mainly used in TreeGridDataSourceActionAttribute)
	/// (Example: For TreeGrid - it instantiates TreeGridFiltering, TreeGridPaging, etc.)
	/// </summary>
	public class TreeGridFeatureFactory : BaseGridFeatureFactory
	{
		// Implementation of the factory design pattern
		/// <summary>
		/// Creates instance of TreeGridFeature(e.g. if feature name is paging creates TreeGridPaging, filtering - TreeGridFiltering, etc.)
		/// </summary>
		/// <param name="featureName"></param>
		/// <returns></returns>
		public override GridFeature CreateGridFeatureInstance(string featureName)
		{
			GridFeature feature = null;
			featureName = featureName.ToLower();
			switch (featureName)
			{
				case "paging":
					feature = new TreeGridPaging();
					break;
				case "sorting":
					feature = new TreeGridSorting();
					break;
				case "summaries":
					feature = new GridSummaries();
					break;
				case "filtering":
					feature = new TreeGridFiltering();
					break;
				//TreeGrid does not support GroupBy
				//case "groupby":
				//	feature = new TreeGridSorting();
				//	break;
			}
			return feature;
		}
	}
	#endregion //TreeGridFeatureFactory

	#region TreeGridDataSourceActionAttribute
	/// <summary>
	/// this is an attribute class which extends the MVC FilterAttribute. It should be put on top of the controller method
	/// that should return JSON (even though in the user code it will return Action Result).
	/// It inherits GridDataSourceActionAttribute as adding specific for the TreeGrid functionality
	/// </summary>
	public class TreeGridDataSourceActionAttribute : GridDataSourceActionAttribute, IActionFilter
	{
        public TreeGridDataSourceActionAttribute()
        {

        }

        /// <summary>
        /// Instantiate tree grid model
        /// </summary>
        /// <returns></returns>
        internal override GridModel InstantiateGridModel()
		{
			InternalTreeGridModel treeGridModel = new InternalTreeGridModel();
			return treeGridModel;
		}
		/// <summary>
		/// Instantiate tree grid model for the request (the overload OnActionExecutionAsync uses)
		/// </summary>
		/// <param name="context">The request.</param>
		/// <returns></returns>
		internal override GridModel InstantiateGridModel(HttpContext context)
		{
			return new InternalTreeGridModel(context);
		}
		/// <summary>
		/// Set specific properties for the TreeGrid model from query string.
		/// </summary>
		/// <param name="gridModel">The grid model.</param>
		/// <param name="queryString">The query string.</param>
		internal override void SetModelPropertiesFromQueryString(GridModel gridModel, IQueryCollection queryString)
		{
			TreeGridModel treegridModel = (TreeGridModel)gridModel;
			int expDepth;
			// Only the parameters the request has, as in MVC 5: a missing key of an IQueryCollection reads as an empty
			// value, which replaced the defaults of the data source settings (expanded and data level keys) with "".
			if (queryString.ContainsKey(TreeGridModel.CHILD_DATA_URL_KEY))
			{
				treegridModel.ChildDataKey = queryString[TreeGridModel.CHILD_DATA_URL_KEY];
			}
			if (queryString.ContainsKey(TreeGridModel.PROPERTY_EXPANDED_KEY)) {
				treegridModel.DataSourceSettings.PropertyExpanded = queryString[TreeGridModel.PROPERTY_EXPANDED_KEY];
			}
			if (queryString.ContainsKey(TreeGridModel.PROPERTY_DATA_LEVEL_KEY))
			{
				treegridModel.DataSourceSettings.PropertyDataLevel = queryString[TreeGridModel.PROPERTY_DATA_LEVEL_KEY];
			}
			// M.H. 19 June 2015 Fix for bug 201454: When remote paging is enabled the  InitialExpandDepth option is not taken into account
			if (queryString.ContainsKey(TreeGridModel.PROPERTY_INITIAL_EXPAND_DEPTH_KEY))
			{
				if (int.TryParse(queryString[TreeGridModel.PROPERTY_INITIAL_EXPAND_DEPTH_KEY], out expDepth)) 
				{
					treegridModel.InitialExpandDepth = expDepth;
				}
			}
			// when remoteLoadOnDemand is true then child data should not be serialized to JSON(except of the cases when initialExpandDepth is configured so rows to be expanded OR filtering is applied and child records are in the result set)
			// when loading for the first time remote data - path is not specified in the URL(if specified this means remoteLoadOnDemand is enabled)
			if (!string.IsNullOrEmpty(queryString[TreeGridModel.PROPERTY_ENABLEREMOTELOADONDEMAND_KEY])) 
			{
				treegridModel.EnableRemoteLoadOnDemand = true;
			}
			// when "path" is in query string then remote load on demand is enabled
			if (!string.IsNullOrEmpty(queryString[TreeGridModel.PROPERTY_PATH_KEY]))
			{
				treegridModel.EnableRemoteLoadOnDemand = true;
				treegridModel.LoadOnDemandPath = queryString[TreeGridModel.PROPERTY_PATH_KEY];
			}
            if (!string.IsNullOrEmpty(queryString[TreeGridModel.PROPERTY_FOREIGN_KEY]))
            {
                treegridModel.ForeignKey = queryString[TreeGridModel.PROPERTY_FOREIGN_KEY];
            }
            if (!string.IsNullOrEmpty(queryString[TreeGridModel.PROPERTY_FOREIGN_ROOT_VALUE_KEY]))
            {
                treegridModel.ForeignKeyRootValue = queryString[TreeGridModel.PROPERTY_FOREIGN_ROOT_VALUE_KEY];
            }
        }
		/// <summary>
		/// infers enabled treegrid features based on request parameters
		/// </summary>
		/// <param name="queryString">name value collection that holds request parameters</param>
		/// <returns></returns>
		internal override List<GridFeature> GetFeaturesFromQueryString(IQueryCollection queryString)
		{
            // return list of TreeGridFeatures - implementation of factory design pattern
         
			return TreeGridDataSourceActionAttribute.InferFeatures(queryString, new TreeGridFeatureFactory());
		}
	}
	#endregion //TreeGridDataSourceActionAttribute

	#region InternalTreeGridModel
	/// <summary>
	/// extension of the TreeGridModel which overrides the ToArrays implementation so that it accepts iqueryable and 
	/// assumes all record properties will be serialized
	/// </summary>
	class InternalTreeGridModel : TreeGridModel
	{
        public InternalTreeGridModel() {
        }
        public InternalTreeGridModel(HttpContext context) : base(context) {
        }
        internal override List<object[]> ToArrays(IQueryable queryable)
		{
			return DataUtils.QueryableToArrays(queryable);
		}
	}
	#endregion //InternalTreeGridModel

}