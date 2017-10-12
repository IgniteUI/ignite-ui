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
    #region GridRowSelectors
    /// <summary>
    /// class defining grid rowselectors options
    /// </summary>
    public class GridRowSelectors : GridInheritableFeature
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for GridRowSelectors 
        /// </summary>
        public GridRowSelectors()
        {
            SetString("name", "RowSelectors");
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
        /// Determines if numbers will be rendered in the row selector cells
        /// </summary>
        public bool? EnableRowNumbering
        {
            get { return GetBool("enableRowNumbering"); }
            set { SetBool("enableRowNumbering", value); }
        }

        /// <summary>
        /// Determines if checkboxes will be rendered in the row selector cells
        /// </summary>
        public bool? EnableCheckBoxes
        {
            get { return GetBool("enableCheckBoxes"); }
            set { SetBool("enableCheckBoxes", value); }
        }

        /// <summary>
        /// A seed to be added to the default numbering
        /// </summary>
        public int? RowNumberingSeed
        {
            get { return GetInt("rowNumberingSeed"); }
            set { SetInt("rowNumberingSeed", value); }
        }

        /// <summary>
        /// Overrides the default column width for the row selector column
        /// </summary>
        public string RowSelectorsColumnWidth
        {
            get { return GetString("rowSelectorColumnWidth"); }
            set { SetString("rowSelectorColumnWidth", value); }
        }

        /// <summary>
        /// Determines if RowSelectors will throw an error if Selection is not enabled
        /// for the grid.
        /// </summary>
        public bool? RequireSelection
        {
            get { return GetBool("requireSelection"); }
            set { SetBool("requireSelection", value); }
        }

        /// <summary>
        /// Determines whether checkboxes will be shown only if row selectors are on focus/selected.
        /// </summary>
        public bool? ShowCheckBoxesOnFocus
        {
            get { return GetBool("showCheckBoxesOnFocus"); }
            set { SetBool("showCheckBoxesOnFocus", value); }
        }

        /// <summary>
        /// Enables/disables showing an overlay after clicking on the header checkbox, which allows selecting all records from all pages.
        /// </summary>
        public bool? EnableSelectAllForPaging
        {
            get { return GetBool("enableSelectAllForPaging"); }
            set { SetBool("enableSelectAllForPaging", value); }
        }

        /// <summary>
        /// Custom template for "select all" overlay with paging
        /// </summary>
        public string SelectAllForPagingTemplate
        {
            get { return GetString("selectAllForPagingTemplate"); }
            set { SetString("selectAllForPagingTemplate", value); }
        }

        /// <summary>
        /// Custom template for "deselect all" overlay with paging
        /// </summary>
        public string DeselectAllForPagingTemplate
        {
            get { return GetString("deselectAllForPagingTemplate"); }
            set { SetString("deselectAllForPagingTemplate", value); }
        }
        #endregion // Public Properties

        #region TransformDataSource
        /// <summary>
        /// rowselectors don't do changes on the data source 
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
    #endregion //GridRowSelectors
}
