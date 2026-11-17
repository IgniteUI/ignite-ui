#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Data.Linq;
using System.Text;
using System.Web.Mvc;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region IGridModel
	/// <summary>
	/// Grid Model Interface
	/// </summary>
	public interface IGridModel
	{
		/// <summary>
		/// list of grid column definitions
		/// </summary>
		List<GridColumn> Columns { get; set; }
		/// <summary>
		/// ID of the control - becomes ID of the container element when rendered on the page (in the HTML)
		/// </summary>
		string ID { get; set; }
		/// <summary>
		/// width of the control - can accept px, percentage, number (as string) 
		/// </summary>
		string Width { get; set; }
		/// <summary>
		/// height of the control - can accept px, percentage, number (as string) 
		/// </summary>
		string Height { get; set; }
		/// <summary>
		/// average height of the rows. This is particularly useful when virtualization is enabled, so that the grid can correctly size virtual areas
		/// </summary>
		string AvgRowHeight { get; set; }
		/// <summary>
		/// if false, Height will be directly set on the grid scrolling container, instead of the topmost DIV container
		/// </summary>
		bool? AutoAdjustHeight { get; set; }
		/// <summary>
		/// default column width for all columns. When set, all columns will have this width set at runtime 
		/// </summary>
		string DefaultColumnWidth { get; set; }
		/// <summary>
		/// when true, column collection will be automatically generated based on the data source column names and data types
		/// </summary>
		bool? AutoGenerateColumns { get; set; }
		/// <summary>
		/// virtualization allows a fixed portion of the DOM to be rendered and reused for performance purposes
		/// </summary>
		bool? Virtualization { get; set; }
		/// <summary>
		/// virtualization mode allows to switch between 'fixed' and 'continuous' virtualization modes
		/// </summary>
		VirtualizationMode? VirtualizationMode { get; set; }
		/// <summary>
		/// vertical virtualization (vertical scrolling ) , for rows only
		/// </summary>
		bool? RowVirtualization { get; set; }
		/// <summary>
		/// horizontal virtualization (horizontal scrolling), for columns only 
		/// </summary>
		bool? ColumnVirtualization { get; set; }
		/*
		/// <summary>
		/// template for column headers (string in the format that jQuery templating can understand) 
		/// </summary>
		string HeaderTemplate { get; set; }

		/// <summary>
		/// template for rows - jQuery templating format
		/// </summary>
		string RowTemplate { get; set; }
		/// <summary>
		/// enables or disables usage of the jQuery templating plugin for rendering data records 
		/// </summary>
		bool? JQueryTemplating { get; set; }
		*/
		/// <summary>
		/// the templating engine that will be used to render the grid and some specific parts of its ui
		/// </summary>
		GridTemplatingEngine? TemplatingEngine { get; set; }
		/// <summary>
		/// reference to the data source object holding data row objects (IQueryable, etc.)
		/// </summary>
		object DataSource { get; set; }
		/// <summary>
		/// Url from which to fetch data, after the grid has been rendered for the first time (if DataSource is not set and the grid is rendered)
		/// it will use the DataSourceUrl to fetch rows (the backend doesn't need to match the MVC backend in that case) 
		/// </summary>
		string DataSourceUrl { get; set; }
		/// <summary>
		/// type of the data source, when DataSourceUrl is specified 
		/// </summary>
		ClientDataSourceType ClientDataSourceType { get; set; }
		/// <summary>
		/// the property in the response JSON holding the list of data rows 
		/// </summary>
		string ResponseDataKey { get; set; }

		/// <summary>
		/// optional primary key - required if features such as grid editing are enabled
		/// </summary>
		string PrimaryKey { get; set; }

		/// <summary>
		/// 
		/// </summary>
		string ForeignKey { get; set; }

		/// <summary>
		/// toggles visibility of the column headers
		/// </summary>
		bool? ShowHeader { get; set; }
		/*
		/// <summary>
		/// toggles visibility of the footer, in case it is rendered 
		/// </summary>
		bool ShowFooter { get; set; }
			*/

		/// <summary>
		/// if FixedHeaders is enabled (default), the headers are rendered in a separate fixed area on top of the table holding data records 
		/// </summary>
		bool? FixedHeaders { get; set; }


		/// <summary>
		/// see FixedHeaders
		/// </summary>
		bool FixedFooters { get; set; }


		/// <summary>
		/// caption text rendered above the headers (spans all columns)
		/// </summary>
		string Caption { get; set; }
		/*
		/// <summary>
		/// 
		/// </summary>
		bool Scrollbars { get; set; }
		*/
		/// <summary>
		/// when accessibility rendering is enabled, all cells and rows have role and aria-describedby attributes rendered 
		/// </summary>
		bool? AccessibilityRendering { get; set; }
		/// <summary>
		/// tab index attribute that is set on the grid container html element 
		/// </summary>
		int? TabIndex { get; set; }
		/// <summary>
		/// when local schema transforming is turned off (default for the MVC grid), there is no additional transformation of data and data types
		/// on the client, that is, data is assumed to come in the correct format and # of columns from the server 
		/// </summary>
		bool? LocalSchemaTransform { get; set; }
		/// <summary>
		/// The difference between compact JSON response and non-compact is that for "compact" mode, JSON is rendered as an array of values, such as
		/// [val1, val2, val3]
		/// while in non-compact mode JSON is rendered as an object with name-value pairs, such as:
		/// {key1: val1, key2: val2, key3: val3 }
		/// </summary>
		bool? GenerateCompactJSONResponse { get; set; }
		/// <summary>
		/// reference to the DataView, returning an instance of a JsonResult
		/// </summary>
		LargeJsonResult DataView { get; set; }
		/// <summary>
		/// a list of GridFeature objects 
		/// </summary>
		List<GridFeature> Features { get; set; }
		/// <summary>
		/// a list of child column layouts
		/// </summary>
		List<IGridModel> ColumnLayouts { get; set; }

		/// <summary>
		/// expand/collapse animation duration
		/// </summary>
		int? AnimationDuration { get; set; }

		/// <summary>
		/// enable disable expand/collapse animations
		/// </summary>
		bool? ExpandCollapseAnimations { get; set; }

		/// <summary>
		/// expand tooltip text
		/// </summary>
		string ExpandTooltip { get; set; }

		/// <summary>
		/// collapse tooltip  text
		/// </summary>
		string CollapseTooltip { get; set; }

		/// <summary>
		/// expand column width 
		/// </summary>
		string ExpandColWidth { get; set; }
		/// <summary>
		/// UpdateUrl is optional and can be set when Updating is enabled. The UpdateUrl should point to an MVC controller action
		/// which will handle persisting changes in the data base through LInQ 
		/// </summary>
		string UpdateUrl { get; set; }

		/// <summary>
		/// If this option is set to true, the height of the grid row will be calculated automatically based on the average row height and the 
		/// visible virtual records. If no average row height is specified, one will be calculated automatically at runtime.
		/// False - no matter what avg row height is set, one will be automatically calculated at runtime
		/// </summary>
		bool? AdjustVirtualHeights { get; set; }

		/// <summary>
		/// enables/disables rendering of alternating row styles (odd and even rows receive different styling). Note that if a custom jQuery 
		/// template is set, this has no effect and CSS for the row should be adjusted manually in the template contents.  
		/// </summary>
		bool? AlternateRowStyles { get; set; }

		/// <summary>
		/// used for virtualization, this is the average value in pixels for a column width 
		/// </summary>
		string AvgColumnWidth { get; set; }

		/// <summary>
		/// explicitly set data source type (such as "json"). Please refer to the documentation of $.ig.DataSource and its type property
		/// </summary>
		string DataSourceType { get; set; }

		/// <summary>
		/// If autofitLastColumn is true and all columns' widths are specified and their combined width is less than the grid width then the last column width will be automatically adjusted to fill the entire grid.
		/// </summary>
		bool? AutofitLastColumn { get; set; }

		/// <summary>
		/// Settings related to REST compliant update routine. This setting is optional and is going to be used
		/// only if Updating is enabled.
		/// </summary>
		RestSetting RestSettings { get; set; }

		/// <summary>
		/// If true, encodes all requests using OData conventions and the $expand syntax.
		/// </summary>
		bool? OData { get; set; }

		/// <summary>
		/// If true, load on demand will be achieved using REST compliant resource access 
		/// with appropriate url-s for the ajax GET calls.
		/// </summary>
		bool? Rest { get; set; }

		/// <summary>
		/// if LoadOnDemand is enabled, databinding will always be done on one level, subsequent levels will be bound based on a specific end user request
		/// (e.g. expanding a row)
		/// </summary>
		bool? LoadOnDemand { get; set; }

		/// <summary>
		/// if InitialExpandDepth is enabled, all rows on that many levels down will be automatically expanded. Not applicable when LoadOnDemand is enabled
		/// (e.g. expanding a row)
		/// </summary>
		int? InitialExpandDepth { get; set; }

		/// <summary>
		/// auto generation of column layouts (hierarchical view) 
		/// </summary>
		bool? AutoGenerateLayouts { get; set; }

		/// <summary>
		/// auto generation of column layouts (hierarchical view) 
		/// </summary>
		bool? AutoCommit { get; set; }

		/// <summary>
		/// specifies whether transactions will be aggregated 
		/// </summary>
		bool? AggregateTransactions { get; set; }

		/// <summary>
		/// auto format options of cell values in grid for numeric and date columns
		/// </summary>
		GridAutoFormat? AutoFormat { get; set; }

		/// <summary>
		/// enables/disables applying hover styles on mouseover
		/// </summary>
		bool? EnableHoverStyles { get; set; }

		/// <summary>
		/// Enables/Disables serializing client date as UTC ISO 8061 string instead of using the local time and zone values.
		/// </summary>
		bool? EnableUTCDates { get; set; }

		/// <summary>
		/// If true then the unbound columns are merged to the datasource at runtime - indeed DataSource is expanded with the new data and this could cause performance issues when dataSource is huge
		/// if false then the unbound data is sent to the client
		/// </summary>
		/// <returns></returns>
		bool? MergeUnboundColumns { get; set; }
		/// <summary>
		/// When dataSource is string defines whether to set data source of type JSONP
		/// </summary>
		bool? JsonpRequest { get; set; }

		/// <summary>
		/// enables/disables check for resizing grid container
		/// </summary>
		bool? EnableResizeContainerCheck { get; set; }
        /// <summary>
        /// Specifies the HTTP verb to be used to issue the requests to a remote data source.
        /// </summary>
        string RequestType { get; set; }
        /// <summary>
        /// Content type of the response. See http://api.jquery.com/jQuery.ajax/ => contentType
        /// </summary>
        string ResponseContentType { get; set; }
		/// <summary>
		/// Configures how the feature chooser icon should display on header cells - e.g. to display as gear icon or to not show gear icon but on click/tap the header cell to show the feature chooser
		/// </summary>
		FeatureChooserIconDisplayMode? FeatureChooserIconDisplay { get; set; }
		/// <summary>
		/// reference to the View's HtmlHelper
		/// </summary>
		HtmlHelper HtmlHelper { get; set; }

		/// <summary>
		/// Sets custom attributes of the div(HTML DOM element on which the grid is instantiated)
		/// </summary>
		IDictionary<string, object> HtmlAttributes { get; set; }

		/// <summary>
		/// returns a JSON string representation of the widget options
		/// </summary>
		/// <returns></returns>
		string ToJson();
		/// <summary>
		/// rebinds the grid 
		/// </summary>
		void DataBind();
		/// <summary>
		/// causes rebinding, and returns the DataView
		/// </summary>
		/// <returns></returns>
		JsonResult GetData();

		/// <summary>
		/// load transaction log so that changes can be persisted to the database using Linq context (from application code). 
		/// </summary>
		List<Transaction<T>> LoadTransactions<T>(string postdata) where T : class;

		/// <summary>
		/// ability to render checkboxes for column with boolean data type
		/// </summary>
		bool? RenderCheckboxes { get; set; }

		/// <summary>
		/// defines the table name in the dataset that contains data for the current layout
		/// </summary>
		string DataMember { get; set; }
		/// <summary>
		/// Get data columns - when there are MultiColumnHeaders return only data columns
		/// </summary>
		/// <param name="layout"></param>
		/// <returns></returns>
		List<GridColumn> GetDataColumns(GridModel layout = null);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="key"></param>
		/// <param name="values"></param>
		void SetUnboundValues(string key, List<object> values);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="key"></param>
		/// <param name="values"></param>
		void SetUnboundValues(string key, Dictionary<object, object> values);

		/// <summary>
		///Settings related to content scrolling
		/// </summary>
		Infragistics.Web.Mvc.Grid.ScrollSettings ScrollSettings { get; set; }
	}
	#endregion // IGridModel
}
