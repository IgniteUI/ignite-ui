#region
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Specialized;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    #region GridCellMerging
    /// <summary>
    /// class defining grid cellmerging options
    /// </summary>
    public class GridCellMerging : GridInheritableFeature
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for GridCellMerging 
        /// </summary>
        public GridCellMerging()
        {
            SetString("name", "CellMerging");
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
        /// Controls the initial grid merged state. 
        /// </summary>
        public CellMergingInitialState? InitialState
        {
            get
            {
                return GetString("initialState") == null ?
                null : (CellMergingInitialState?)Enum.Parse(typeof(CellMergingInitialState), GetString("initialState"), true);
            }
            set
            {
                SetString("initialState", value == null ? null : value.ToString().ToLower());
            }
        }
        #endregion // Public Properties

        #region TransformDataSource
        /// <summary>
        /// cellmerging don't do changes on the data source 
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
    #endregion //GridCellMerging
}