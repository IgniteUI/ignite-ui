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
    #region GridResponsive
    /// <summary>
    /// Class defining grid responsive ui options
    /// </summary>
    public class GridResponsive : GridInheritableFeature
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for GridResponsive 
        /// </summary>
        public GridResponsive()
        {
            this.ColumnSettings = new List<ResponsiveColumnSetting>();

            SetString("name", "Responsive");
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
        /// If this option is set to true an igResponsiveContainer widget will 
        /// be attached to the igGrid control which will notify the feature when 
        /// changes in the width of the container occur.
        /// </summary>
        public bool? ReactOnContainerWidthChanges
        {
            get { return GetBool("reactOnContainerWidthChanges"); }
            set { SetBool("reactOnContainerWidthChanges", value); }
        }

        /// <summary>
        /// If this option is set to true the widget will ensure the grid's
        /// width is always set to 100%.
        /// </summary>
        public bool? ForceResponsiveGridWidth
        {
            get { return GetBool("forceResponsiveGridWidth"); }
            set { SetBool("forceResponsiveGridWidth", value); }
        }

        /// <summary>
        /// The amount of pixels the window needs to resize with for the grid to respond.
        /// </summary>
        public int? ResponsiveSensitivity
        {
            get { return GetInt("responsiveSensitivity"); }
            set { SetInt("responsiveSensitivity", value); }
        }

        /// <summary>
        /// The recognized Types of environments and their configuration.
        /// </summary>
        [HtmlAttributeNotBound]
        public ResponsiveSetting ResponsiveModes
        {
            get { return GetModel<ResponsiveSetting>("responsiveModes"); }
            set { SetModel<ResponsiveSetting>("responsiveModes", value); }
        }

        /// <summary>
        /// Enable or disable the responsive vertical rendering for the grid.
        /// </summary>
        public bool? EnableVerticalRendering
        {
            get { return GetBool("enableVerticalRendering"); }
            set { SetBool("enableVerticalRendering", value); }
        }

        /// <summary>
        /// Specifies a template to render a record with in a list-view style layout per mode.
        /// </summary>
        [HtmlAttributeNotBound]
        public ResponsiveSetting SingleColumnTemplate
        {
            get { return GetModel<ResponsiveSetting>("singleColumnTemplate"); }
            set { SetModel<ResponsiveSetting>("singleColumnTemplate", value); }
        }

        /// <summary>
        /// The browser window's width under which the grid will render its contents vertically.
        /// Leave default for automatic detection
        /// </summary>
        public string WindowWidthToRenderVertically
        {
            get { return GetString("windowWidthToRenderVertically"); }
            set { SetString("windowWidthToRenderVertically", value); }
        }

        /// <summary>
        /// The width of the properties column when vertical rendering is enabled
        /// </summary>
        public string PropertiesColumnWidth
        {
            get { return GetString("propertiesColumnWidth"); }
            set { SetString("propertiesColumnWidth", value); }
        }

        /// <summary>
        /// The width of the values column when vertical rendering is enabled
        /// </summary>
        public string ValuesColumnWidth
        {
            get { return GetString("valuesColumnWidth"); }
            set { SetString("valuesColumnWidth", value); }
        }

        /// <summary>
        /// When windowWidthToRenderVertically is null, determine minimal widths columns can 
        /// take before forcing vertical rendering for the grid.
        /// </summary>
        [HtmlAttributeNotBound]
        public ColumnWidths AllowedColumnWidthPerType
        {
            get { return GetModel<ColumnWidths>("allowedColumnWidthPerType"); }
            set { SetModel<ColumnWidths>("allowedColumnWidthPerType", value); }
        }

        /// <summary>
        /// A list of column settings that specifies how columns will react 
        /// based on the environment the grid is run on.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<ResponsiveColumnSetting> ColumnSettings
        {
            get { return GetIEnumerable<List<ResponsiveColumnSetting>>("columnSettings"); }
            set { SetIEnumerable("columnSettings", value); }
        }
        #endregion // Public Properties

        #region TransformDataSource
        /// <summary>
        /// tooltips don't do changes on the data source 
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
    #endregion //GridResponsive
}