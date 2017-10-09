using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for the <see cref="TileManagerModel"/> widget
    /// </summary>
    public class TileManagerWrapper
    {
        #region Members

        HtmlHelper _helper;

        #endregion

        #region Contructor

        /// <summary>
        /// Initializes a new instance of the <see cref="TileManagerWrapper"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public TileManagerWrapper(HtmlHelper helper)
        {
            _helper = helper;
            this.Model = new TileManagerModel();
        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the model.
        /// </summary>
        /// <value>
        /// The model.
        /// </value>
        private TileManagerModel Model { get; set; }

        #endregion

        #region Setters

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.ID"/>
        /// </summary>
        /// <param name="id">The id.</param>
        /// <returns>self</returns>
        public TileManagerWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.HtmlAttributes"/>.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns>self</returns>
        public TileManagerWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.Width"/>
        /// </summary>
        /// <param name="width">The width of the container.</param>
        /// <returns>self</returns>
        public TileManagerWrapper Width(int? width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.Height"/>
        /// </summary>
        /// <param name="height">The height of the container.</param>
        /// <returns>self</returns>
        public TileManagerWrapper Height(int? height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.ColumnWidth"/>
        /// </summary>
        /// <param name="columnWidth">The width of each column.</param>
        /// <returns>self</returns>
        public TileManagerWrapper ColumnWidth(int? columnWidth)
        {
            this.Model.ColumnWidth = columnWidth;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.ColumnHeight"/>
        /// </summary>
        /// <param name="columnHeight">The height of each column.</param>
        /// <returns>self</returns>
        public TileManagerWrapper ColumnHeight(int? columnHeight)
        {
            this.Model.ColumnHeight = columnHeight;
            return this;
        }

        /// <summary>
        /// See the <see cref="Infragistics.Web.Mvc.TileManagerModel.ColumnWidth"/>
        /// </summary>
        /// <param name="columnsWidth">A list of strings representing the columns widths.</param>
        /// <returns>self</returns>
        public TileManagerWrapper ColumnWidth(List<string> columnsWidth)
        {
            this.Model.AddOption("columnWidth", columnsWidth);
            return this;
        }

        /// <summary>
        /// See the <see cref="Infragistics.Web.Mvc.TileManagerModel.ColumnHeight"/>
        /// </summary>
        /// <param name="columnsHeight">A list of strings representing the columns heights.</param>
        /// <returns>self</returns>
        public TileManagerWrapper ColumnHeight(List<string> columnsHeight)
        {
            this.Model.AddOption("columnHeight", columnsHeight);
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.Cols"/>
        /// </summary>
        /// <param name="cols">The number of columns.</param>
        /// <returns>self</returns>
        public TileManagerWrapper Cols(int? cols)
        {
            this.Model.Cols = cols;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.Rows"/>
        /// </summary>
        /// <param name="rows">The number of rows.</param>
        /// <returns>self</returns>
        public TileManagerWrapper Rows(int? rows)
        {
            this.Model.Rows = rows;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.MarginLeft"/>
        /// </summary>
        /// <param name="marginLeft">The horizontal spacing between tiles.</param>
        /// <returns>self</returns>
        public TileManagerWrapper MarginLeft(int? marginLeft)
        {
            this.Model.MarginLeft = marginLeft;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.RearrangeItems"/>
        /// </summary>
        /// <param name="rearrangeItems">The option specifies whether the items should be rearranged when the container is resized.</param>
        /// <returns>self</returns>
        public TileManagerWrapper RearrangeItems(bool? rearrangeItems)
        {
            this.Model.RearrangeItems = rearrangeItems;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.MarginTop"/>
        /// </summary>
        /// <param name="marginTop">The vertical spacing between tiles.</param>
        /// <returns>self</returns>
        public TileManagerWrapper MarginTop(int? marginTop)
        {
            this.Model.MarginTop = marginTop;
            return this;
        }

        /// <summary>
        /// Creates a builder for <see cref="Infragistics.Web.Mvc.LayoutConfiguration.Items"/>
        /// </summary>
        /// <param name="builderAction">The builder action.</param>
        /// <returns></returns>
        public TileManagerWrapper Items(Action<LayoutConfigurationItemBuilder> builderAction)
        {
            this.Model.Items.Clear();
            LayoutConfigurationItemBuilder builder = new LayoutConfigurationItemBuilder(this.Model.Items);
            builderAction(builder);
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.DataSource"/>
        /// </summary>
        /// <param name="dataSource">The data source.</param>
        /// <returns>self</returns>
        public TileManagerWrapper DataSource(object dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.MinimizedState"/>
        /// </summary>
        /// <param name="minimizedState">The minimized state.</param>
        /// <returns>self</returns>
        public TileManagerWrapper MinimizedState(string minimizedState)
        {
            this.Model.MinimizedState = minimizedState;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.MaximizedState"/>.
        /// </summary>
        /// <param name="maximizedState">The maximized state.</param>
        /// <returns>self</returns>
        public TileManagerWrapper MaximizedState(string maximizedState)
        {
            this.Model.MaximizedState = maximizedState;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.MaximizedTileIndex"/>.
        /// </summary>
        /// <param name="maximizedTileIndex">The maximized tile index.</param>
        /// <returns>self</returns>
        public TileManagerWrapper MaximizedTileIndex(string maximizedTileIndex)
        {
            this.Model.MaximizedTileIndex = maximizedTileIndex;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.TileSelector"/>.
        /// </summary>
        /// <param name="tileSelector">The selector specifying which elements to be considered as tiles.</param>
        /// <returns>self</returns>
        public TileManagerWrapper TileSelector(string tileSelector)
        {
            this.Model.TileSelector = tileSelector;
            return this;
        }

        /// <summary>
        /// Sets <see cref="Infragistics.Web.Mvc.TileManagerModel.RightPanelCols"/>
        /// </summary>
        /// <param name="rightPanelCols">The initial number of the columns in the right panel.</param>
        /// <returns>self</returns>
        public TileManagerWrapper RightPanelCols(int? rightPanelCols)
        {
            this.Model.RightPanelCols = rightPanelCols;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.RightPanelTilesWidth"/>.
        /// </summary>
        /// <param name="rightPanelTilesWidth">The right panel tiles width.</param>
        /// <returns>self</returns>
        public TileManagerWrapper RightPanelTilesWidth(string rightPanelTilesWidth)
        {
            this.Model.RightPanelTilesWidth = rightPanelTilesWidth;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.RightPanelTilesHeight"/>.
        /// </summary>
        /// <param name="rightPanelTilesHeight">The right panel tiles height.</param>
        /// <returns>self</returns>
        public TileManagerWrapper RightPanelTilesHeight(string rightPanelTilesHeight)
        {
            this.Model.RightPanelTilesHeight = rightPanelTilesHeight;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.ShowRightPanelScroll"/>.
        /// </summary>
        /// <param name="showRightPanelScroll">The option specifying whether the right panel should
        /// show scrollbar when tiles are overflowing.</param>
        /// <returns>self</returns>
        public TileManagerWrapper ShowRightPanelScroll(bool? showRightPanelScroll)
        {
            this.Model.ShowRightPanelScroll = showRightPanelScroll;
            return this;
        }

        /// <summary>
        /// <see cref="TileManagerModel.SplitterOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public TileManagerWrapper SplitterOptions(Action<TileManagerSplitterOptionsWrapper> wrapperAction)
        {
            if (wrapperAction == null)
            {
                this.Model.SplitterOptions = null;
            }
            else
            {
                TileManagerSplitterOptionsWrapper wrapper = new TileManagerSplitterOptionsWrapper(this.Model.SplitterOptions);
                wrapperAction(wrapper);
            }

            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.PreventMaximizingSelector"/>
        /// </summary>
        /// <param name="preventMaximizingSelector">The selector specifying which elements
        /// should not trigger maximizing when clicked on.</param>
        /// <returns>self</returns>
        public TileManagerWrapper PreventMaximizingSelector(string preventMaximizingSelector)
        {
            this.Model.PreventMaximizingSelector = preventMaximizingSelector;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.AnimationDuration"/>.
        /// </summary>
        /// <param name="animationDuration">The animation duration.</param>
        /// <returns>self</returns>
        public TileManagerWrapper AnimationDuration(int? animationDuration)
        {
            this.Model.AnimationDuration = animationDuration;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.DataSourceUrl"/>
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public TileManagerWrapper DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.ResponseDataKey"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public TileManagerWrapper ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.ResponseDataType"/>.
        /// </summary>
        /// <param name="responseDataType">Type of the response data.</param>
        /// <returns>self</returns>
        public TileManagerWrapper ResponseDataType(string responseDataType)
        {
            this.Model.ResponseDataType = responseDataType;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.DataSourceType"/>
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public TileManagerWrapper DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.RequestType"/>
        /// </summary>
        /// <param name="requestType">Type of the request.</param>
        /// <returns>self</returns>
        public TileManagerWrapper RequestType(string requestType)
        {
            this.Model.RequestType = requestType;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.TileManagerModel.ResponseContentType"/>
        /// </summary>
        /// <param name="responseContentType">Type of the response content.</param>
        /// <returns>self</returns>
        public TileManagerWrapper ResponseContentType(string responseContentType)
        {
            this.Model.ResponseContentType = responseContentType;
            return this;
        }

        /// <summary>
        /// Sets the tile manager <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents">The client events.</param>
        /// <returns></returns>
        public TileManagerWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            this.Model.ClientEvents = clientEvents;
            return this;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName">Name of the event.</param>
        /// <param name="eventHandler">The event handler.</param>
        /// <returns>self</returns>
        public TileManagerWrapper AddClientEvent(string eventName, string eventHandler)
        {
            this.Model.AddClientEvent(eventName, eventHandler);
            return this;
        }

        #endregion

        #region Public Methods

        /// <summary>
        /// Databinds the <see cref="Infragistics.Web.Mvc.TileManagerModel"/>
        /// </summary>
        /// <returns>self</returns>
        public TileManagerWrapper DataBind()
        {
            this.Model.DataBind();
            return this;
        }

        /// <summary>
        /// Render the tile manager widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>Html String</returns>
        public MvcHtmlString Render()
        {
            return MvcHtmlString.Create(new TileManagerRenderer(this._helper, this.Model).Render());
        }

        #endregion
    }
}