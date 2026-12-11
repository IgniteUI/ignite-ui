#region usings
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Text;
using Infragistics.Web.Mvc.Framework;

#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region GridFeature
    /// <summary>
    /// base class for all grid features
    /// </summary>
    public abstract class GridFeature : LocalizationBaseModel
	{
        #region Abstract Method definitions
        /// <summary>
        /// name of the feature, need to be set by every feature
        /// </summary>
        public virtual string Name
        {
            get { return GetString("name"); }
        }
        /*
        /// <summary>
        /// render the JSON options 
        /// </summary>
        /// <param name="builder"></param>
        public abstract void RenderOptions(StringBuilder builder);
         */
        /// <summary>
        /// this is an abstract method that every feature need to implement in case it does any additional transformations on the data source
        /// such as sorting, filtering, paging 
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public abstract void TransformDataSource(IQueryCollection queryString, IGridModel grid, out IQueryable queryable);
        #endregion // Abstract Method definitions

        #region HandleResponse
        /// <summary>
        /// should be implemented in classes where necessary
        /// </summary>
        /// <param name="result"></param>
        public virtual void HandleResponse(LargeJsonResult result)
        {

        }
        /// <summary>
        /// accepts a wrapped grid response
        /// </summary>
        /// <param name="response"></param>
        public virtual void HandleResponse(WrappedGridResponse response)
        {

        }
        #endregion
    }
    #endregion //Grid Feature
}