#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Data.Linq;
using System.Text;
using System.Web.Mvc;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region IListViewModel
	/// <summary>
    /// ListView Model Interface
    /// </summary>
	public interface IListViewModel
	{
		/// <summary>
		/// ID of the control - becomes ID of the container element when rendered on the page (in the HTML)
		/// </summary>
		string ID { get; set; }
		/// <summary>
		/// Whether the list view should appear inset in the page
		/// </summary>
		bool? Inset { get; set; }
		/// <summary>
		/// indicates if an ol or ul should be used as the main element for a databound list
		/// </summary>
		bool? NumberedList { get; set; }
		/// <summary>
		/// IG templating style template that will be used to render list items
		/// </summary>
		string ItemTemplate { get; set; }
		/// <summary>
		/// IG templating style template that will be used to render details about list items in a sub page
		/// </summary>
		string ItemDetailsTemplate { get; set; }
		/// <summary>
		/// Selector pointing to html element whose child elements will be used as the item template, if the ItemTemplate
		/// is not set.  This container should be hidden from view by the developer on the page.
		/// </summary>
		string ItemTemplateContainerSelector { get; set; }
		/// <summary>
		/// Selector pointing to html element whose child elements will be used as the item details template, if the 
		/// ItemDetailsTemplate is not set.  This container should be hidden from view by the developer on the page.
		/// </summary>
		string ItemDetailsTemplateContainerSelector { get; set; }
		/// <summary>
		/// reference to the data source object holding data row objects (IQueryable, etc.)
		/// </summary>
		object DataSource { get; set; }
		/// <summary>
		/// Url from which to fetch data, after the list has been rendered for the first time (if DataSource is not set and the list is rendered)
		/// it will use the DataSourceUrl to fetch list items (the backend doesn't need to match the MVC backend in that case) 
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
		/// the type of data in response
		/// </summary>
		string ResponseDataType { get; set; }

		/// <summary>
		/// Whether to show no image, an icon, or a thumbnail
		/// </summary>
		ImageMode ImageMode { get; set; }
		/// <summary>
		/// Whether to show a count bubble
		/// </summary>
		bool? ShowCount { get; set; }
		/// <summary>
		/// Whether to show no heading tag in the LI.  Can be H1 to H6 depending upon value.
		/// </summary>
		HeadingMode ItemHeaderSize { get; set; }

		/// <summary>
		/// Gets or sets the data binding properties.
		/// </summary>
		/// <value>The data binding properties.</value>
		ListViewBindings Bindings { get; set; }

		/// <summary>
		/// when local schema transforming is turned off (default for the MVC list), there is no additional transformation of data and data types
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
		/// a list of ListViewFeature objects 
		/// </summary>
		List<ListViewFeature> Features { get; set; }
		/// <summary>
		/// The child layout object
		/// </summary>
		IListViewChildLayoutModel ChildLayout { get; set; }

		/// <summary>
		/// if LoadOnDemand is enabled, databinding will always be done on one level, subsequent levels will be bound based on a specific end user request
		/// (e.g. expanding a row)
		/// </summary>
		bool? LoadChildrenOnDemand { get; set; }

		/// <summary>
		/// auto generation of column layouts (hierarchical view) 
		/// </summary>
		bool? AutoGenerateLayouts { get; set; }

		#region Theme properties
		/// <summary>
		/// The name of the swatch to apply to list items
		/// </summary>
		string ItemTheme { get; set; }
		/// <summary>
		/// The name of the swatch to apply to list items
		/// </summary>
		string SearchTheme { get; set; }
		/// <summary>
		/// The name of the swatch to apply to the search tray
		/// </summary>
		string SearchFooterTheme { get; set; }
		/// <summary>
		/// The name of the swatch to apply to the footer bar of the search area
		/// </summary>
		string CountTheme { get; set; }
		/// <summary>
		/// The name of the swatch to apply to count bubbles in a sub page
		/// </summary>
		string SubPageHeaderTheme { get; set; }
		/// <summary>
		/// The name of the swatch to apply to list dividers (when rendered from source)
		/// </summary>
		string ListDividerTheme { get; set; }
		#endregion

		/// <summary>
		/// The text displayed in the search tray footer when it is collapsed and all the states are default.
		/// If null, uses $.ig.mobileListView.locale.searchTrayExpandLabel	
		/// </summary>
		string SearchTrayExpandLabel { get; set; }
		/// <summary>
		/// Whether the list view is binding to oData service through remote data
		/// </summary>
		bool? OData { get; set; }

		/// <summary>
		/// reference to the View's HtmlHelper
		/// </summary>
		HtmlHelper HtmlHelper { get; set; }

		/// <summary>
		/// returns a JSON string representation of the widget options
		/// </summary>
		/// <returns></returns>
		string ToJson();
		/// <summary>
		/// rebinds the list 
		/// </summary>
		void DataBind();
		/// <summary>
		/// causes rebinding, and returns the DataView
		/// </summary>
		/// <returns></returns>
		JsonResult GetData();

		/// <summary>
		/// If this option is set to true, sub pages for local data are created the first time the list view is bound
		/// </summary>
		bool? CreateSubPagesOnInit { get; set; }

		/// <summary>
		/// Enables formatting of the dates as UTC. Note that this may be desirable when the dates are coming from a backend, encoded as UTC. Otherwise, if dates are created on the client (in the browser), most probably keeping enableUTCDates to false is the desired behavior
		/// </summary>
		bool? EnableUTCDates { get; set; }

	}
    #endregion // IListView
}
