using System;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// A list of static strings representing the public events on the list view
	/// </summary>
	public static class ListViewEvents
	{
		/// <summary>
		/// Event fired before data binding takes place.
		/// </summary>
		public static string DataBinding = "dataBinding";

		/// <summary>
		/// Event fired after data binding is complete.
		/// </summary>
		public static string DataBound = "dataBound";

		/// <summary>
		/// Event fired before cleaning up the UL/OL and rendering new items.
		/// </summary>
		public static string DataRendering = "dataRendering";
		
		/// <summary>
		/// Event fired before after the list is completely rendered.
		/// </summary>
		public static string DataRendered = "dataRendered";
		
		/// <summary>
		/// Event fired before the search tray is rendered for the list.
		/// </summary>
		public static string RenderingTray = "renderingTray";
		
		/// <summary>
		/// Event fired after the search tray is rendered for the list.
		/// </summary>
		public static string RenderedTray = "renderedTray";
		
		/// <summary>
		/// Event fired before the search tray footer bar is rendered for the list.
		/// </summary>
		public static string RenderingTrayFooterBar = "renderingTrayFooterBar";
		/* Event fired after the search tray footer bar is rendered for the list.
		Use ui.owner to get reference to igList.
		*/
		public static string RenderedTrayFooterBar = "renderedTrayFooterBar";
		
		/// <summary>
		/// Event fired before footer is rendered to the list.  Use to add contents to footer.
		/// </summary>
		public static string FooterRendering = "footerRendering";
		
		/// <summary>
		/// Event fired after list view footer has been rendered.
		/// </summary>
		public static string FooterRendered = "footerRendered";
		
		/// <summary>
		/// Event fired before new list items are rendered.
		/// </summary>
		public static string ItemsRendering = "itemsRendering";
		
		/// <summary>
		/// Event fired after list items have been created and added to the DOM.
		/// </summary>
		public static string ItemsRendered = "itemsRendered";
		
		/// <summary>
		/// Event fired before page for child list and/or details is created.
		/// </summary>
		public static string SubPageCreating = "subPageCreating";
		
		/// <summary>
		/// Event fired after page when child list and/or details is created.
		/// </summary>
		public static string SubPageCreated = "subPageCreated";
		
		/// <summary>
		/// Event fired after $.ig.DataSource schema has been generated, in case it needs to be modified.
		/// </summary>
		public static string SchemaGenerated = "schemaGenerated";
		
		/// <summary>
		/// Event fired if there is an error in the request, when the list is doing a remote operation,
		/// such as data binding, load on demand, sorting, etc. 
		/// </summary>
		public static string RequestError = "requestError";

		// hierarchical events
		/// <summary>
		/// Event which is fired when children are about to be populated (Load on demand)
		/// </summary>
		public static string ChildrenPopulating = "childrenPopulating";

		/// <summary>
		/// Event which is fired when children have been populated (Load on demand) 
		/// </summary>
		public static string ChildrenPopulated = "childrenPopulated";
	}

	/// <summary>
	/// A list of static strings representing the public events for list view filtering feature
	/// </summary>
	public static class ListViewFilteringEvents
	{
		/// <summary>
		/// Event fired before sort preset is changed in the filter.
		/// </summary>
		public static string PresetChanging = "presetChanging";


		/// <summary>
		/// Event fired after the preset has been changed and the data rerendered.
		/// </summary>
		public static string PresetChanged = "presetChanged";

		/// <summary>
		/// Event fired before scope preset is changed in the filter.
		/// </summary>
		public static string ScopeChanging = "scopeChanging";

		/// <summary>
		/// Event fired before the keyword in the search bar has changed.
		/// </summary>
		public static string ScopeChanged = "scopeChanged";

		/// <summary>
		/// Event fired before scope preset is changed in the filter.
		/// </summary>
		public static string KeywordChanging = "keywordChanging";

		/// <summary>
		/// Event fired after the keyword in the search bar has changed.
		/// </summary>
		public static string KeywordChanged = "KeywordChanged";
	}

	/// <summary>
	/// A list of static strings representing the public events for list view sorting feature
	/// </summary>
	public static class ListViewSortingEvents
	{
		/// <summary>
		/// Event fired before sort preset is changed in the filter.
		/// </summary>
		public static string PresetChanging = "presetChanging";

		/// <summary>
		/// Event fired after the preset has been changed and the data rerendered.
		/// </summary>
		public static string PresetChanged = "presetChanged";
	}

	/// <summary>
	/// A list of static strings representing the public events for list view load on demand feature
	/// </summary>
	public static class ListViewLoadOnDemandEvents
	{
		/// <summary>
		/// Event fired before requesting new items via a button click or via automatic mode
		/// </summary>
		public static string ItemsRequesting = "itemsRequesting";

		/// <summary>
		/// Event fired after new items have been rendered in the list view
		/// </summary>
		public static string ItemsRequested = "itemsRequested";
	}
}
