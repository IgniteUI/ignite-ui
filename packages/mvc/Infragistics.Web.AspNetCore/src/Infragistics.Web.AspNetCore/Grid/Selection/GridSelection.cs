using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections.Specialized;

using System.Text;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// grid selection feature
    /// </summary>
    public class GridSelection : GridFeature
    {
        #region Constructor
        /// <summary>
        /// Selection feature
        /// </summary>
        public GridSelection()
        {
            SetString("name", "Selection");
        }
        #endregion

        #region properties
        /// <summary>
        /// enables / disables multiple selection of cells and rows
        /// </summary>
        public bool? MultipleSelection
        {
            get { return GetBool("multipleSelection"); }
            set { SetBool("multipleSelection", value); }
        }

        /// <summary>
        /// allows selecting multiple cells by dragging them with the mouse 
        /// </summary>
        public bool? MouseDragSelect
        {
            get { return GetBool("mouseDragSelect"); }
            set { SetBool("mouseDragSelect", value); }
        }

        /// <summary>
        /// enables / disables activation (when CTRL is used) and keyboard navigation in general
        /// </summary>
        public bool? Activation
        {
            get { return GetBool("activation"); }
            set { SetBool("activation", value); }
        }

        /// <summary>
        /// wrap around enables automatic navigation to the opposite record or cell on the next user action, once the first or last one is reached
        /// </summary>
        public bool? WrapAround
        {
            get { return GetBool("wrapAround"); }
            set { SetBool("wrapAround", value); }
        }

        /// <summary>
        /// Selection mode. Can be either row or cell 
        /// </summary>
        public SelectionMode? Mode
        {
            get { return GetString("mode") == null ? null : (SelectionMode?)Enum.Parse(typeof(SelectionMode), GetString("mode"), true); }
            set { SetString("mode", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// if true multiple selection of cells is done as if CTRL is being held. the option is disregarded if mode is set to row.
        /// </summary>
        public bool? MultipleCellSelectOnClick
        {
            get { return GetBool("multipleCellSelectOnClick"); }
            set { SetBool("multipleCellSelectOnClick", value); }
        }

        /// <summary>
        /// allows selecting multiple cells by touch-enabled drag 
        /// </summary>
        public bool? TouchDragSelect
        {
            get { return GetBool("touchDragSelect"); }
            set { SetBool("touchDragSelect", value); }
        }

        /// <summary>
        /// if true will skip going into child grids with down / up / right / left arrow keys
        /// </summary>
        public bool? SkipChildren
        {
            get { return GetBool("skipChildren"); }
            set { SetBool("skipChildren", value); }
        }

        /// <summary>
        /// provides the ability to ctrl drag multiple selection windows when selection mode is 'cell'
        /// </summary>
        public bool? AllowMultipleRangeSelection
        {
            get { return GetBool("allowMultipleRangeSelection"); }
            set { SetBool("allowMultipleRangeSelection", value); }
        }

        /// <summary>
        /// allows selection persistance between states. Requires grid's primaryKey option to be set
        /// </summary>
        public bool? Persist
        {
            get { return GetBool("persist"); }
            set { SetBool("persist", value); }
        }

        #endregion

        #region TransformDataSource
        /// <summary>
        /// selection doesn't do changes on the data source 
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(IQueryCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            // N/A
            queryable = grid.DataSource as IQueryable;
        }
        #endregion
    }
}