using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Collections;
using System.Web.Script.Serialization;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model describing the igTileManager widget
    /// </summary>
    public class TileManagerModel : LocalizationBaseModel
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TileManagerModel" /> class.
        /// </summary>
        public TileManagerModel()
        {

        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the ID.
        /// </summary>
        /// <value>
        /// The ID.
        /// </value>
        public string ID { get; set; }

        /// <summary>
        /// Gets or sets the HTML attributes.
        /// </summary>
        /// <value>
        /// The HTML attributes.
        /// </value>
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Gets or sets the width of the container.
        /// </summary>
        /// <value>
        /// The width of the container.
        /// </value>
        public int? Width
        {
            get
            {
                return GetInt("width");
            }
            set
            {
                SetInt("width", value);
            }
        }

        /// <summary>
        /// Gets or sets the height of the container.
        /// </summary>
        /// <value>
        /// The height of the container.
        /// </value>
        public int? Height
        {
            get
            {
                return GetInt("height");
            }
            set
            {
                SetInt("height", value);
            }
        }

        /// <summary>
        /// Gets or sets the width of each column.
        /// </summary>
        /// <value>
        /// The width of each column.
        /// </value>
        public int? ColumnWidth
        {
            get
            {
                return GetInt("columnWidth");
            }
            set
            {
                SetInt("columnWidth", value);
            }
        }

        /// <summary>
        /// Gets or sets the height of each column.
        /// </summary>
        /// <value>
        /// The height of each column.
        /// </value>
        public int? ColumnHeight
        {
            get
            {
                return GetInt("columnHeight");
            }
            set
            {
                SetInt("columnHeight", value);
            }
        }

        /// <summary>
        /// Gets or sets a list of column widths.
        /// </summary>
        /// <value>
        /// Each width is a string with width in px, percents or asterisk (*) which will fill the remaining width.
        /// If more that one column has an asterisk value, the remaining width
        /// will be equally distributed between the columns.
        /// </value>
        public List<string> ColumnsWidth
        {
            get
            {
                return GetIEnumerable<List<string>>("columnsWidth");
            }
            set
            {
                SetIEnumerable<List<string>>("columnsWidth", value);
            }
        }

        /// <summary>
        /// Gets or sets a list of column heights.
        /// </summary>
        /// <value>
        /// Each width is a string with height in px, percents or asterisk (*) which will fill the remaining height.
        /// If more that one column has an asterisk value, the remaining height
        /// will be equally distributed between the columns.
        /// </value>
        public List<string> ColumnsHeight
        {
            get
            {
                return GetIEnumerable<List<string>>("columnsHeight");
            }
            set
            {
                SetIEnumerable<List<string>>("columnsHeight", value);
            }
        }

        /// <summary>
        /// Gets or sets the number of columns.
        /// </summary>
        /// <value>
        /// The number of columns.
        /// </value>
        public int? Cols
        {
            get
            {
                return GetInt("cols");
            }
            set
            {
                SetInt("cols", value);
            }
        }

        /// <summary>
        /// Gets or sets the number of rows.
        /// </summary>
        /// <value>
        /// The number of rows.
        /// </value>
        public int? Rows
        {
            get
            {
                return GetInt("rows");
            }
            set
            {
                SetInt("rows", value);
            }
        }

        /// <summary>
        /// Gets or sets the horizontal spacing between tiles.
        /// </summary>
        /// <value>
        /// The horizontal spacing between tiles.
        /// </value>
        public int? MarginLeft
        {
            get
            {
                return GetInt("marginLeft");
            }
            set
            {
                SetInt("marginLeft", value);
            }
        }

        /// <summary>
        /// Gets or sets the vertical spacing between tiles.
        /// </summary>
        /// <value>
        /// The vertical spacing between tiles.
        /// </value>
        public int? MarginTop
        {
            get
            {
                return GetInt("marginTop");
            }
            set
            {
                SetInt("marginTop", value);
            }
        }

        /// <summary>
        /// Gets or sets the rearrange items option.
        /// </summary>
        /// <value>
        /// The option specifies whether the items should be rearranged when the container is resized.
        /// </value>
        public bool? RearrangeItems
        {
            get
            {
                return GetBool("rearrangeItems");
            }
            set
            {
                SetBool("rearrangeItems", value);
            }
        }

        /// <summary>
        /// Gets or sets the item descriptions in the layout configuration.
        /// </summary>
        /// <value>
        /// The item configurations.
        /// </value>
        public List<LayoutConfigurationItem> Items
        {
            get
            {
                return GetIEnumerable<List<LayoutConfigurationItem>>("items");
            }
            set
            {
                SetIEnumerable<List<LayoutConfigurationItem>>("items", value);
            }
        }

        /// <summary>
        /// Gets or sets the data source.
        /// </summary>
        /// <value>
        /// The data source.
        /// </value>
        public object DataSource
        {
            get
            {
                return GetValue<object>("dataSource");
            }
            set
            {
                SetValue<object>("dataSource", value);
            }
        }

        /// <summary>
        /// Gets or sets the minimized state.
        /// </summary>
        /// <value>
        /// The minimized state.
        /// </value>
        public string MinimizedState
        {
            get
            {
                return GetString("minimizedState");
            }
            set
            {
                SetString("minimizedState", value);
            }
        }

        /// <summary>
        /// Gets or sets the maximized state.
        /// </summary>
        /// <value>
        /// The maximized state.
        /// </value>
        public string MaximizedState
        {
            get
            {
                return GetString("maximizedState");
            }
            set
            {
                SetString("maximizedState", value);
            }
        }

        /// <summary>
        /// Gets or sets the maximized tile index.
        /// </summary>
        /// <value>
        /// The maximized tile index.
        /// </value>
        public string MaximizedTileIndex
        {
            get
            {
                return GetString("maximizedTileIndex");
            }
            set
            {
                SetString("maximizedTileIndex", value);
            }
        }

        /// <summary>
        /// Gets or sets the tile selector.
        /// </summary>
        /// <value>
        /// The selector specifying which elements to be considered as tiles.
        /// </value>
        public string TileSelector
        {
            get
            {
                return GetString("tileSelector");
            }
            set
            {
                SetString("tileSelector", value);
            }
        }

        /// <summary>
        /// Gets or sets the initial number of columns in the right panel.
        /// </summary>
        /// <value>
        /// The initial number of the columns in the right panel.
        /// </value>
        public int? RightPanelCols
        {
            get
            {
                return GetInt("rightPanelCols");
            }
            set
            {
                SetInt("rightPanelCols", value);
            }
        }

        /// <summary>
        /// Gets or sets the right panel tiles width.
        /// </summary>
        /// <value>
        /// The right panel tiles width.
        /// </value>
        public string RightPanelTilesWidth
        {
            get
            {
                return GetString("rightPanelTilesWidth");
            }
            set
            {
                SetString("rightPanelTilesWidth", value);
            }
        }

        /// <summary>
        /// Gets or sets the right panel tiles height.
        /// </summary>
        /// <value>
        /// The right panel tiles height.
        /// </value>
        public string RightPanelTilesHeight
        {
            get
            {
                return GetString("rightPanelTilesHeight");
            }
            set
            {
                SetString("rightPanelTilesHeight", value);
            }
        }

        /// <summary>
        /// Gets or sets the show right panel scroll option.
        /// </summary>
        /// <value>
        /// The option specifying whether the right panel should
        /// show scrollbar when tiles are overflowing.
        /// </value>
        public bool? ShowRightPanelScroll
        {
            get
            {
                return GetBool("showRightPanelScroll");
            }
            set
            {
                SetBool("showRightPanelScroll", value);
            }
        }

        /// <summary>
        /// Gets or sets container of variables which defines splitter functionality.
        /// </summary>
        /// <value>
        /// The options specifying the splitter functionality.
        /// </value>
        public TileManagerSplitterOptions SplitterOptions 
        {
            get 
            {
                return this.GetModel<TileManagerSplitterOptions>("splitterOptions");
            }
            set
            {
                this.SetModel<TileManagerSplitterOptions>("splitterOptions", value);
            }
        }

        /// <summary>
        /// Gets or sets the show splitter option.
        /// </summary>
        /// <value>
        /// The option specifying whether the splitter should be shown.
        /// </value>
        public bool? ShowSplitter
        {
            get
            {
                return GetBool("showSplitter");
            }
            set
            {
                SetBool("showSplitter", value);
            }
        }

        /// <summary>
        /// Gets or sets the prevent maximizing selector.
        /// </summary>
        /// <value>
        /// The selector specifying which elements
        /// to not trigger maximizing when clicked on.
        /// </value>
        public string PreventMaximizingSelector
        {
            get
            {
                return GetString("preventMaximizingSelector");
            }
            set
            {
                SetString("preventMaximizingSelector", value);
            }
        }

        /// <summary>
        /// Gets or sets the animation duration.
        /// </summary>
        /// <value>
        /// The animation duration.
        /// </value>
        public int? AnimationDuration
        {
            get
            {
                return GetInt("animationDuration");
            }
            set
            {
                SetInt("animationDuration", value);
            }
        }

        /// <summary>
        /// Gets or sets the data source URL.
        /// </summary>
        /// <value>
        /// The data source URL.
        /// </value>
        public string DataSourceUrl
        {
            get
            {
                return GetString("dataSourceUrl");
            }
            set
            {
                SetString("dataSourceUrl", value);
            }
        }

        /// <summary>
        /// Gets or sets the response data key.
        /// </summary>
        /// <value>
        /// The response data key.
        /// </value>
        public string ResponseDataKey
        {
            get
            {
                return GetString("responseDataKey");
            }
            set
            {
                SetString("responseDataKey", value);
            }
        }

        /// <summary>
        /// Gets or sets the type of the response data.
        /// </summary>
        /// <value>
        /// The type of the response data.
        /// </value>
        public string ResponseDataType
        {
            get
            {
                return GetString("responseDataType");
            }
            set
            {
                SetString("responseDataType", value);
            }
        }

        /// <summary>
        /// Gets or sets the type of the data source.
        /// </summary>
        /// <value>
        /// The type of the data source.
        /// </value>
        public string DataSourceType
        {
            get
            {
                return GetString("dataSourceType");
            }
            set
            {
                SetString("dataSourceType", value);
            }
        }

        /// <summary>
        /// Gets or sets the type of the request.
        /// </summary>
        /// <value>
        /// The type of the request.
        /// </value>
        public string RequestType
        {
            get 
            {
                return GetString("requestType");
            }
            set 
            {
                SetString("requestType", value);
            }
        }

        /// <summary>
        /// Gets or sets the type of the response content.
        /// </summary>
        /// <value>
        /// The type of the response content.
        /// </value>
        public string ResponseContentType
        {
            get
            {
                return GetString("responseContentType");
            }
            set
            {
                SetString("responseContentType", value);
            }
        }

        /// <summary>
        /// Gets or sets the data view.
        /// </summary>
        /// <value>The data view.</value>
        public LargeJsonResult DataView { get; set; }

        #endregion

        #region Public Methods

        /// <summary>
        /// Databinds the Tile Manager model to an IQueriable
        /// </summary>
        public void DataBind()
        {
            IQueryable queriableDS;
            if (this.DataSource is IQueryable)
                queriableDS = this.DataSource as IQueryable;
            else if (this.DataSource is IEnumerable)
                queriableDS = ((IEnumerable)this.DataSource).AsQueryable();
            else
                throw new Exception("The supplied DataSource must be of type IEnumerable or IQueryable");

            if (this.DataView == null)
            {
                this.DataView = new LargeJsonResult();
                this.DataView.Data = queriableDS;
                JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
                this.SetJSLiteral("dataSource", serializer.Serialize(queriableDS));
            }
            else
            {
                this.SetJSLiteral("dataSource", "null");
            }
        }

        #endregion
    }
}