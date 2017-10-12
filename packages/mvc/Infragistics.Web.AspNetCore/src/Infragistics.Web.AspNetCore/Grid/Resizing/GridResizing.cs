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
    #region GridResizing
    /// <summary>
    /// class defining grid resizing options
    /// </summary>
    public class GridResizing : GridInheritableFeature
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for GridResizing 
        /// </summary>
        public GridResizing()
        {
            this.ColumnSettings = new List<ColumnResizingSetting>();

            SetString("name", "Resizing");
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
        /// <summary>
        /// Resize the column to the size of the longest currently visible cell value.
        /// </summary>
        public bool? AllowDoubleClickToResize
        {
            get { return GetBool("allowDoubleClickToResize"); }
            set { SetBool("allowDoubleClickToResize", value); }
        }

        /// <summary>
        /// Specifies whether the resizing should be deferred until the user finishes resizing or applied immediately.
        /// </summary>
        public bool? DeferredResizing
        {
            get { return GetBool("deferredResizing"); }
            set { SetBool("deferredResizing", value); }
        }

        /// <summary>
        /// The width in pixels of the resizing handle which is position at the right side of each resizeable column header.
        /// </summary>
        public int? HandleTreshold
        {
            get { return GetInt("handleTreshold"); }
            set { SetInt("handleTreshold", value); }
        }

        /// <summary>
        /// list of column settings 
        /// </summary>
        [HtmlAttributeNotBound]
        public List<ColumnResizingSetting> ColumnSettings
        {
            get { return GetIEnumerable<List<ColumnResizingSetting>>("columnSettings"); }
            set { SetIEnumerable("columnSettings", value); }
        }
        #endregion // Public Properties

        #region TransformDataSource
        /// <summary>
        /// resizing doesn't do changes on the data source 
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
    #endregion //GridResizing
}