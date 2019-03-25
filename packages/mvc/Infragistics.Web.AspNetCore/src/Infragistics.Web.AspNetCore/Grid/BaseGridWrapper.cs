using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using Infragistics.Web.Mvc.Framework;
namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Grid definition containing methods that can be chained. Implementation of the Fluent design pattern which allows the control
    /// to be configured directly in the view
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <typeparam name="TOut"></typeparam>
    public abstract class BaseGridWrapper<T, TOut> : LocalizationBaseWrapper<T, TOut>
		where T : GridModel, new()
		where TOut : BaseGridWrapper<T, TOut>
	{
        private IHtmlHelper _helper;

        public BaseGridWrapper(IHtmlHelper helper){
            this._helper = helper;
        }
        public BaseGridWrapper()
        {
           
        }
        #region Public properties
        /// <summary>
        /// a reference to the model where all configurations are set as properties
        /// </summary>

        #endregion

        #region Setters (Chaining)
        /// <summary>
        /// ID of the control. Also becomes the ID of the HTML div that serves as the topmost container of the grid on the page
        /// <see cref="GridModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        public TOut ID(string id)
        {
            this.Model.ID = id;
            return this as TOut;
        }
		/// <summary>
		/// Set HtmlAttributes to the HTML div element
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public TOut HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this as TOut;
        }
       
        /// <summary>
        /// width of the grid: Example: "500", "500px", "50%"
        /// <see cref="GridModel.Width"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public TOut Width(string width)
        {
            this.Model.Width = width;
            return this as TOut;
        }
        /// <summary>
        /// height of the grid: Example: "500", "500px", "50%"
        /// <see cref="GridModel.Height"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns></returns>
        public TOut Height(string height)
        {
            this.Model.Height = height;
            return this as TOut;
        }

        /// <summary>
        /// average row height in pixels (useful when virtualization is used)
        /// <see cref="GridModel.AvgRowHeight"/>
        /// </summary>
        /// <param name="avgRowHeight"></param>
        /// <returns></returns>
        public TOut AvgRowHeight(string avgRowHeight)
        {
            this.Model.AvgRowHeight = avgRowHeight;
            return this as TOut;
        }

        /// <summary>
        /// if false, Height will be directly set on the grid scrolling container, instead of the topmost DIV container
        /// </summary>
        /// <param name="autoAdjustHeight"></param>
        /// <returns></returns>
        public TOut AutoAdjustHeight(bool autoAdjustHeight)
        {
            this.Model.AutoAdjustHeight = autoAdjustHeight;
            return this as TOut;
        }

        /// <summary>
        /// default column width
        /// <see cref="GridModel.DefaultColumnWidth"/>
        /// </summary>
        /// <param name="defaultWidth"></param>
        /// <returns></returns>
        public TOut DefaultColumnWidth(string defaultWidth)
        {
            this.Model.DefaultColumnWidth = defaultWidth;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.AutoGenerateColumns"/>
        /// </summary>
        /// <param name="autoGenerateColumns"></param>
        /// <returns></returns>
        public TOut AutoGenerateColumns(bool autoGenerateColumns)
        {
            this.Model.AutoGenerateColumns = autoGenerateColumns;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.Virtualization"/>
        /// </summary>
        /// <param name="virtualization"></param>
        /// <returns></returns>
        public TOut Virtualization(bool virtualization)
        {
            this.Model.Virtualization = virtualization;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.AdjustVirtualHeights"/>
        /// </summary>
        /// <param name="adjustVirtualHeights"></param>
        /// <returns></returns>
        public TOut AdjustVirtualHeights(bool? adjustVirtualHeights)
        {
            this.Model.AdjustVirtualHeights = adjustVirtualHeights;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.AlternateRowStyles"/>
        /// </summary>
        /// <param name="alternateRowStyles"></param>
        /// <returns></returns>
        public TOut AlternateRowStyles(bool? alternateRowStyles)
        {
            this.Model.AlternateRowStyles = alternateRowStyles;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.AvgColumnWidth"/>
        /// </summary>
        /// <param name="avgColumnWidth"></param>
        /// <returns></returns>
        public TOut AvgColumnWidth(string avgColumnWidth)
        {
            this.Model.AvgColumnWidth = avgColumnWidth;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.DataSourceType"/>
        /// </summary>
        /// <param name="dataSourceType"></param>
        /// <returns></returns>
        public TOut DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.AutofitLastColumn"/>
        /// </summary>
        /// <param name="autofitLastColumn"></param>
        /// <returns></returns>
        public TOut AutofitLastColumn(bool autofitLastColumn)
        {
            this.Model.AutofitLastColumn = autofitLastColumn;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.VirtualizationMode"/>
        /// </summary>
        /// <param name="virtualizationMode"></param>
        /// <returns></returns>
        public TOut VirtualizationMode(VirtualizationMode virtualizationMode)
        {
            this.Model.VirtualizationMode = virtualizationMode;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.RowVirtualization"/>
        /// </summary>
        /// <param name="virtualization"></param>
        /// <returns></returns>
        public TOut RowVirtualization(bool virtualization)
        {
            this.Model.RowVirtualization = virtualization;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.ColumnVirtualization"/>
        /// </summary>
        /// <param name="virtualization"></param>
        /// <returns></returns>
        public TOut ColumnVirtualization(bool virtualization)
        {
            this.Model.ColumnVirtualization = virtualization;
            return this as TOut;
        }
        /*
        /// <summary>
        /// <see cref="GridModel.HeaderTemplate"/>
        /// </summary>
        /// <param name="headerTemplate"></param>
        /// <returns></returns>
        public TOut HeaderTemplate(string headerTemplate)
        {
            this.Model.HeaderTemplate = headerTemplate;
            return this as TOut;
        }
         
        /// <summary>
        /// <see cref="GridModel.RowTemplate"/>
        /// </summary>
        /// <param name="rowTemplate"></param>
        /// <returns></returns>
        public TOut RowTemplate(string rowTemplate)
        {
            this.Model.RowTemplate = rowTemplate;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.JQueryTemplating"/>
        /// </summary>
        /// <param name="jQueryTemplating"></param>
        /// <returns></returns>
        public TOut JQueryTemplating(bool jQueryTemplating)
        {
            this.Model.JQueryTemplating = jQueryTemplating;
            return this as TOut;
        }
        */
        /// <summary>
		/// <see cref="GridModel.TemplatingEngine"/>
		/// </summary>
		/// <param name="templatingEngine"></param>
		/// <returns></returns>
		public TOut TemplatingEngine(GridTemplatingEngine templatingEngine)
		{
			this.Model.TemplatingEngine = templatingEngine;
			return this as TOut;
		}
        /// <summary>
        /// <see cref="GridModel.DataSource"/>
        /// </summary>
        /// <param name="dataSource"></param>
        /// <returns></returns>
        public TOut DataSource(object dataSource)
        {
            this.Model.DataSource = dataSource;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.DataSourceUrl"/>
        /// </summary>
        /// <param name="dataSourceUrl"></param>
        /// <returns></returns>
        public TOut DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.ClientDataSourceType"/>
        /// </summary>
        /// <param name="Type"></param>
        /// <returns></returns>
        public TOut ClientDataSourceType(ClientDataSourceType Type)
        {
            this.Model.ClientDataSourceType = Type;
            return this as TOut;
        }
        /// <summary>
        /// Specifies the HTTP verb to be used to issue the requests to a remote data source.
        /// </summary>
        /// <param name="requestType"></param>
        /// <returns></returns>
        public TOut RequestType(string requestType)
        {
            this.Model.RequestType = requestType;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.ResponseDataKey"/>
        /// </summary>
        /// <param name="responseDataKey"></param>
        /// <returns></returns>
        public TOut ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this as TOut;
        }

        /// <summary>
        /// optional primary key
        /// </summary>
        /// <param name="primaryKey"></param>
        /// <returns></returns>
        public TOut PrimaryKey(string primaryKey)
        {
            this.Model.PrimaryKey = primaryKey;
            return this as TOut;
        }

        /// <summary>
        /// optional foreign key
        /// </summary>
        /// <param name="foreignKey"></param>
        /// <returns></returns>
        public TOut ForeignKey(string foreignKey)
        {
            this.Model.ForeignKey = foreignKey;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.ShowHeader"/>
        /// </summary>
        /// <param name="showHeader"></param>
        /// <returns></returns>
        public TOut ShowHeader(bool showHeader)
        {
            this.Model.ShowHeader = showHeader;
            return this as TOut;
        }
        /*
        /// <summary>
        /// <see cref="GridModel.ShowFooter"/>
        /// </summary>
        /// <param name="showFooter"></param>
        /// <returns></returns>
        public TOut ShowFooter(bool showFooter)
        {
            this.Model.ShowFooter = showFooter;
            return this as TOut;
        }
        */
        /// <summary>
        /// <see cref="GridModel.FixedHeaders"/>
        /// </summary>
        /// <param name="fixedHeaders"></param>
        /// <returns></returns>
        public TOut FixedHeaders(bool fixedHeaders)
        {
            this.Model.FixedHeaders = fixedHeaders;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.FixedFooters"/>
        /// </summary>
        /// <param name="fixedFooters"></param>
        /// <returns></returns>
        public TOut FixedFooters(bool fixedFooters)
        {
            this.Model.FixedFooters = fixedFooters;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.Caption"/>
        /// </summary>
        /// <param name="caption"></param>
        /// <returns></returns>
        public TOut Caption(string caption)
        {
            this.Model.Caption = caption;
            return this as TOut;
        }
        /*
        /// <summary>
        /// <see cref="GridModel.Scrollbars"/>
        /// </summary>
        /// <param name="scrollbars"></param>
        /// <returns></returns>
        public TOut Scrollbars(bool scrollbars)
        {
            this.Model.Scrollbars = scrollbars;
            return this as TOut;
        }
         */
        /// <summary>
        /// <see cref="GridModel.TabIndex"/>
        /// </summary>
        /// <param name="tabIndex"></param>
        /// <returns></returns>
        public TOut TabIndex(int tabIndex)
        {
            this.Model.TabIndex = tabIndex;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.AccessibilityRendering"/>
        /// </summary>
        /// <param name="accessibilityRendering"></param>
        /// <returns></returns>
        public TOut AccessibilityRendering(bool accessibilityRendering)
        {
            this.Model.AccessibilityRendering = accessibilityRendering;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.LocalSchemaTransform"/>
        /// </summary>
        /// <param name="localSchemaTransform"></param>
        /// <returns></returns>
        public TOut LocalSchemaTransform(bool localSchemaTransform)
        {
            this.Model.LocalSchemaTransform = localSchemaTransform;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.GenerateCompactJSONResponse"/>
        /// </summary>
        /// <param name="compact"></param>
        /// <returns></returns>
        public TOut GenerateCompactJSONResponse(bool compact)
        {
            this.Model.GenerateCompactJSONResponse = compact;
            return this as TOut;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="url"></param>
        /// <returns></returns>
        public TOut UpdateUrl(string url)
        {
            this.Model.UpdateUrl = url;
            return this as TOut;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public TOut RestSettings(Action<RestSettingBuilder<T>> builder)
        {
            var s = new RestSettingBuilder<T>();
            builder(s);
            this.Model.RestSettings = s.Settings;
            return this as TOut;
        }
		/// <summary>
		/// <see cref="GridModel.OData"/>
		/// </summary>
		/// <param name="odata"></param>
		/// <returns></returns>
		public TOut OData(bool odata)
		{
			this.Model.OData = odata;
			return this as TOut;
		}
        /// <summary>
        /// 
        /// </summary>
        /// <param name="rest"></param>
        /// <returns></returns>
        public TOut Rest(bool rest)
        {
            this.Model.Rest = rest;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.AutoCommit"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public TOut AutoCommit(bool enable)
        {
            this.Model.AutoCommit = enable;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.AggregateTransactions"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public TOut AggregateTransactions(bool enable)
        {
            this.Model.AggregateTransactions = enable;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="GridModel.AutoFormat"/>
        /// </summary>
        /// <param name="autoFormat"></param>
        /// <returns>this</returns>
        public TOut AutoFormat(GridAutoFormat autoFormat)
        {
            this.Model.AutoFormat = autoFormat;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.DataBind()"/>
        /// </summary>
        /// <returns></returns>
        public TOut DataBind()
        {
            this.Model.DataBind();
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.ExpandTooltip"/>
        /// </summary>
        /// <param name="tooltip"></param>
        /// <returns></returns>
        public TOut ExpandTooltip(string tooltip)
        {
            this.Model.ExpandTooltip = tooltip;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.CollapseTooltip"/>
        /// </summary>
        /// <param name="tooltip"></param>
        /// <returns></returns>
        public TOut CollapseTooltip(string tooltip)
        {
            this.Model.CollapseTooltip = tooltip;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.ExpandColWidth"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public TOut ExpandColWidth(string width)
        {
            this.Model.ExpandColWidth = width;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.ExpandCollapseAnimations"/>
        /// </summary>
        /// <param name="animations"></param>
        /// <returns></returns>
        public TOut ExpandCollapseAnimations(bool? animations)
        {
            this.Model.ExpandCollapseAnimations = animations;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridModel.AnimationDuration"/>
        /// </summary>
        /// <param name="duration"></param>
        /// <returns></returns>
        public TOut AnimationDuration(int? duration)
        {
            this.Model.AnimationDuration = duration;
            return this as TOut;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="initialExpandDepth"></param>
        /// <returns></returns>
        public TOut InitialExpandDepth(int initialExpandDepth)
        {
            this.Model.InitialExpandDepth = initialExpandDepth;
            return this as TOut;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public TOut RenderCheckboxes(bool enable)
        {
            this.Model.RenderCheckboxes = enable;
            return this as TOut;
        }

		/// <summary>
		/// defines the table name in the dataset that contains data for the current layout
		/// </summary>
		/// <param name="dataMember"></param>
		/// <returns></returns>
		public TOut DataMember(string dataMember)
		{
			this.Model.DataMember = dataMember;
			return this as TOut;
		}

        /// <summary>
        /// enables hovering styles on mouseover
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public TOut EnableHoverStyles(bool enable)
        {
            this.Model.EnableHoverStyles = enable;
            return this as TOut;
        }

        /// <summary>
        /// enables formatting of the dates as UTC. Note that this may be desirable when the dates are coming from a backend, encoded as UTC. Otherwise, if dates are created on the client (in the browser), most probably keeping enableUTCDates to false is the desired behavior
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public TOut EnableUTCDates(bool enable)
        {
            this.Model.EnableUTCDates = enable;
            return this as TOut;
        }
		/// <summary>
		/// If true then the unbound columns are merged to the datasource at runtime - indeed DataSource is expanded with the new data and this could cause performance issues when dataSource is huge
		/// if false then the unbound data is sent to the client
		/// </summary>
		/// <param name="mergeUnboundColumns"></param>
		/// <returns></returns>
		public TOut MergeUnboundColumns(bool mergeUnboundColumns)
		{
			this.Model.MergeUnboundColumns = mergeUnboundColumns;
			return this as TOut;
		}
        /// <summary>
        /// When dataSource is string defines whether to set data source of Type JSONP
        /// </summary>
        /// <param name="jsonpRequest"></param>
        /// <returns></returns>
        public TOut JsonpRequest(bool jsonpRequest)
        {

            this.Model.JsonpRequest = jsonpRequest;
            return this as TOut;
        }
        /// <summary>
        /// enables/disables check for resizing grid container
        /// </summary>
        /// <param name="enableResizeContainerCheck"></param>
        /// <returns></returns>
        public TOut EnableResizeContainerCheck(bool enableResizeContainerCheck)
        {
            this.Model.EnableResizeContainerCheck = enableResizeContainerCheck;
            return this as TOut;
        }
        /// <summary>
        /// Configures how the feature chooser icon should display on header cells - e.g. to display as gear icon or to not show gear icon but on click/tap the header cell to show the feature chooser
        /// </summary>
        /// <param name="featureChooserIconDisplay"></param>
        /// <returns></returns>
        public TOut FeatureChooserIconDisplay(FeatureChooserIconDisplayMode featureChooserIconDisplay)
        {
            this.Model.FeatureChooserIconDisplay = featureChooserIconDisplay;
            return this as TOut;
        }
		/// <summary>
		/// Content Type of the response. See http://api.jquery.com/jQuery.ajax/ => contentType
		/// </summary>
		/// <param name="responseContentType"></param>
		/// <returns></returns>
		public TOut ResponseContentType(string responseContentType)
		{
			this.Model.ResponseContentType = responseContentType;
			return this as TOut;
		}
		/// <summary>
		/// This method set unbound values for the specified column key. It should be called after unbound columns with the specified key is set. 
		/// It should be set mapping between key of the dictionary and primary key
		/// </summary>
		/// <param name="key"></param>
		/// <param name="values"></param>
		/// <returns></returns>
		public TOut SetUnboundValues(string key, Dictionary<object, object> values)
		{
			this.Model.SetUnboundValues(key, values);
			return this as TOut;
		}
		/// <summary>
		/// This method set unbound values for the specified column key. It should be called after unbound columns are set in columns list object
		/// Values of unbound columns are shown as ordered in the list
		/// </summary>
		/// <param name="key"></param>
		/// <param name="values"></param>
		/// <returns></returns>
		public TOut SetUnboundValues(string key, List<object> values)
		{
			this.Model.SetUnboundValues(key, values);
			return this as TOut;
		}
        /// <summary>
        /// Sets the grid model <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents"></param>
        /// <returns></returns>
        public TOut ClientEvents(Dictionary<string, string> clientEvents)
        {
           this.Model.ClientEvents = clientEvents;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName"></param>
        /// <param name="eventHandler"></param>
        /// <returns></returns>
        public TOut AddClientEvent(string eventName, string eventHandler)
        {
            this.Model.AddClientEvent(eventName, eventHandler);
            return this as TOut;
        }
        #endregion // chained methods

        #region Public Methods
        /// <summary>
        /// renders the grid on the Mvc View
        /// </summary>
        /// <returns></returns>
		public abstract HtmlString Render();
        #endregion // Public Methods
	}
}