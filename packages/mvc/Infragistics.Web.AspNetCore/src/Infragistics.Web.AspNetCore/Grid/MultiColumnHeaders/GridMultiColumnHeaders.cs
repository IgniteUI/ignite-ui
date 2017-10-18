#region 
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;

using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    #region MultiColumnHeaders
    /// <summary>
    /// class defining grid multicolumn headers options
    /// </summary>
    public class GridMultiColumnHeaders : GridInheritableFeature
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for MultiColumnHeaders
        /// </summary>
        public GridMultiColumnHeaders()
        {
            SetString("name", "MultiColumnHeaders");
        }
        #endregion // Constructor

        #region Name
        /// <summary>
        /// Feature name
        /// </summary>
        public override string Name
        {
            get
            {
                return GetString("name");
            }
        }
        #endregion

        #region Public Properties
        #endregion // Public Properties

        #region TransformDataSource
        /// <summary>
        /// multicolumn headers doesn't do changes on the data source 
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(IQueryCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            // N/A
            queryable = grid.DataSource as IQueryable;
        }
        #endregion // TransformDataSource
    }
    #endregion //MultiColumnHeaders
}