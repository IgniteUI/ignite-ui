#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web.Mvc;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region IListView
    /// <summary>
    /// 
    /// </summary>
    /// <typeparam name="T"></typeparam>
	public interface IListView<T> where T : class
	{
		/// <summary>
		/// 
		/// </summary>
		IListViewModel Model { get; }

		/// <summary>
		/// 
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		IListView<T> ID(string id);
		
		/// <summary>
		/// auto generation of layouts
		/// </summary>
		/// <param name="autoGenerateLayouts"></param>
		/// <returns></returns>
		ListView<T> AutoGenerateLayouts(bool autoGenerateLayouts);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="lod"></param>
		/// <returns></returns>
		IListView<T> LoadChildrenOnDemand(bool lod);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="features"></param>
		/// <returns></returns>
		IListView<T> Features(Action<ListViewFeatureBuilder<T>> features);
		
		/// <summary>
		/// 
		/// </summary>
		/// <param name="inset"></param>
		/// <returns></returns>
		IListView<T> Inset(bool inset);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="numberedList"></param>
		/// <returns></returns>
		IListView<T> NumberedList(bool numberedList);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="itemTemplate"></param>
		/// <returns></returns>
		IListView<T> ItemTemplate(string itemTemplate);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="itemDetailsTemplate"></param>
		/// <returns></returns>
		IListView<T> ItemDetailsTemplate(string itemDetailsTemplate);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="itemTemplateContainerSelector"></param>
		/// <returns></returns>
		IListView<T> ItemTemplateContainerSelector(string itemTemplateContainerSelector);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="itemDetailsTemplateContainerSelector"></param>
		/// <returns></returns>
		IListView<T> ItemDetailsTemplateContainerSelector(string itemDetailsTemplateContainerSelector);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="dataSource"></param>
		/// <returns></returns>
		IListView<T> DataSource(object dataSource);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="dataSourceUrl"></param>
		/// <returns></returns>
		IListView<T> DataSourceUrl(string dataSourceUrl);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="type"></param>
		/// <returns></returns>
		IListView<T> ClientDataSourceType(ClientDataSourceType type);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="responseDataKey"></param>
		/// <returns></returns>
		IListView<T> ResponseDataKey(string responseDataKey);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="responseDataType"></param>
		/// <returns></returns>
		IListView<T> ResponseDataType(string responseDataType);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="imageMode"></param>
		/// <returns></returns>
		IListView<T> ImageMode(ImageMode imageMode);
		/// <summary>
		/// 
		/// </summary>
		/// <param name="showCount"></param>
		/// <returns></returns>
		IListView<T> ShowCount(bool showCount);


		/// <summary>
		/// 
		/// </summary>
		/// <param name="itemHeaderSize"></param>
		/// <returns></returns>
		IListView<T> ItemHeaderSize(HeadingMode itemHeaderSize);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="listBindings"></param>
		/// <returns></returns>
		IListView<T> Bindings(Action<ListViewBindingsWrapper<T>> listBindings);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="layout"></param>
		/// <returns></returns>
		ListView<T> ChildLayout(Action<ListViewChildLayoutBuilder<T>> layout);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="localSchemaTransform"></param>
		/// <returns></returns>
		IListView<T> LocalSchemaTransform(bool localSchemaTransform);

		/// <summary>
		/// 
		/// </summary>
		/// <param name="compact"></param>
		/// <returns></returns>
		IListView<T> GenerateCompactJSONResponse(bool compact);

		#region Theme properties
		/// <summary>
		/// Get/sets the name of the swatch to apply to list items
		/// </summary>
		/// <param name="itemTheme">The new list item theme</param>
		/// <returns>This IListView</returns>
		IListView<T> ItemTheme(string itemTheme);
		/// <summary>
		/// Get/sets the name of the swatch to apply to list items
		/// </summary>
		/// <param name="searchTheme">The new search tray theme</param>
		/// <returns>This IListView</returns>
		IListView<T> SearchTheme(string searchTheme);
		/// <summary>
		/// Get/sets the name of the swatch to apply to the search tray
		/// </summary>
		/// <param name="searchFooterTheme">The new search tray footer theme</param>
		/// <returns>This IListView</returns>
		IListView<T> SearchFooterTheme(string searchFooterTheme);
		/// <summary>
		/// Get/sets the name of the swatch to apply to the footer bar of the search area
		/// </summary>
		/// <param name="countTheme">The new count theme</param>
		/// <returns>This IListView</returns>
		IListView<T> CountTheme(string countTheme);
		/// <summary>
		/// Get/sets the name of the swatch to apply to count bubbles in a sub page
		/// </summary>
		/// <param name="subPageHeaderTheme">The new header theme</param>
		/// <returns>This IListView</returns>
		IListView<T> SubPageHeaderTheme(string subPageHeaderTheme);
		/// <summary>
		/// Get/sets the name of the swatch to apply to list dividers (when rendered from source)
		/// </summary>
		/// <param name="listDividerTheme"></param>
		/// <returns>This IListView</returns>
		IListView<T> ListDividerTheme(string listDividerTheme);
		#endregion

		/// <summary>
		/// Get/sets the text of search tray when it is collapsed and empty to override the localized value.
		/// </summary>
		/// <param name="searchTrayExpandLabel"></param>
		/// <returns>This IListView</returns>
		IListView<T> SearchTrayExpandLabel(string searchTrayExpandLabel);

		/// <summary>
		/// If this option is set to true, sub pages for local data are created the first time the list view is bound
		/// </summary>
		/// <param name="createSubPagesOnInit"></param>
		IListView<T> CreateSubPagesOnInit(bool createSubPagesOnInit);

		/// <summary>
		/// Whether to bind to oData
		/// </summary>
		/// <param name="oData"></param>
		/// <returns></returns>
		IListView<T> OData(bool oData);

		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		IListView<T> DataBind();

		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		MvcHtmlString Render();

		/// <summary>
		/// Enables formatting of the dates as UTC. Note that this may be desirable when the dates are coming from a backend, encoded as UTC. Otherwise, if dates are created on the client (in the browser), most probably keeping enableUTCDates to false is the desired behavior
		/// </summary>
		/// <param name="enableUTCDates"></param>
		/// <returns></returns>
		IListView<T> EnableUTCDates(bool? enableUTCDates);
	}
    #endregion // IListView
}
