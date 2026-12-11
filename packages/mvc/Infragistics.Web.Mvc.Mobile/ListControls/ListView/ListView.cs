#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Collections.Specialized;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Data;
using System.Reflection;
#endregion // usings


namespace Infragistics.Web.Mvc.Mobile
{
    #region ListView
    /// <summary>
    /// ListView definition containing methods that can be chained. Implementation of the Fluent design pattern which allows the control
    /// to be configured directly in the view
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ListView<T> : IListView<T> where T : class
    {
        #region Members
        private HtmlHelper _helper;
        #endregion // Members

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="helper"></param>
        public ListView(HtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new ListViewModel();
            this.Model.HtmlHelper = helper;
        }

        /// <summary>
        /// default constructor to be used for child layouts 
        /// </summary>
        public ListView()
        {
            this.Model = new ListViewModel();
        }
        #endregion // Constructor

        #region Public properties
        /// <summary>
        /// a reference to the model where all configurations are set as properties
        /// </summary>
        public IListViewModel Model { get; set; }
        #endregion

        #region Setters (Chaining)
        /// <summary>
        /// ID of the control. Also becomes the ID of the HTML div that serves as the topmost container of the ListView on the page
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        public IListView<T> ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

		/// <summary>
		/// Whether the list view should appear inset in the page
		/// </summary>
		/// <param name="inset"></param>
		/// <returns></returns>
		public IListView<T> Inset(bool inset)
		{
			this.Model.Inset = inset;
			return this;
		}

		/// <summary>
		/// Indicates if an ol or ul should be used as the main element for a databound list
		/// </summary>
		/// <param name="numberedList"></param>
		/// <returns></returns>
		public IListView<T> NumberedList(bool numberedList)
		{
			this.Model.NumberedList = numberedList;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewModel.ItemTemplate"/>
		/// </summary>
		/// <param name="itemTemplate"></param>
		/// <returns></returns>
		public IListView<T> ItemTemplate(string itemTemplate)
		{
			this.Model.ItemTemplate = itemTemplate;
			return this;
		}
		/// <summary>
		/// <see cref="ListViewModel.ItemDetailsTemplate"/>
		/// </summary>
		/// <param name="itemDetailsTemplate"></param>
		/// <returns></returns>
		public IListView<T> ItemDetailsTemplate(string itemDetailsTemplate)
		{
			this.Model.ItemDetailsTemplate = itemDetailsTemplate;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewModel.ItemTemplateContainerSelector"/>
		/// </summary>
		/// <param name="itemTemplateContainerSelector"></param>
		/// <returns></returns>
		public IListView<T> ItemTemplateContainerSelector(string itemTemplateContainerSelector)
		{
			this.Model.ItemTemplateContainerSelector = itemTemplateContainerSelector;
			return this;
		}
		/// <summary>
		/// <see cref="ListViewModel.ItemDetailsTemplateContainerSelector"/>
		/// </summary>
		/// <param name="itemDetailsTemplateContainerSelector"></param>
		/// <returns></returns>
		public IListView<T> ItemDetailsTemplateContainerSelector(string itemDetailsTemplateContainerSelector)
		{
			this.Model.ItemDetailsTemplateContainerSelector = itemDetailsTemplateContainerSelector;
			return this;
		}

        /// <summary>
        /// <see cref="ListViewModel.DataSource"/>
        /// </summary>
        /// <param name="dataSource"></param>
        /// <returns></returns>
        public IListView<T> DataSource(object dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }
        /// <summary>
        /// <see cref="ListViewModel.DataSourceUrl"/>
        /// </summary>
        /// <param name="dataSourceUrl"></param>
        /// <returns></returns>
        public IListView<T> DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this;
        }
        /// <summary>
        /// <see cref="ListViewModel.ClientDataSourceType"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
        public IListView<T> ClientDataSourceType(ClientDataSourceType type)
        {
            this.Model.ClientDataSourceType = type;
            return this;
        }
        /// <summary>
        /// <see cref="ListViewModel.ResponseDataKey"/>
        /// </summary>
        /// <param name="responseDataKey"></param>
        /// <returns></returns>
        public IListView<T> ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this;
        }

		/// <summary>
		/// <see cref="ListViewModel.ResponseDataType"/>
		/// </summary>
		/// <param name="responseDataType"></param>
		/// <returns></returns>
		public IListView<T> ResponseDataType(string responseDataType)
		{
			this.Model.ResponseDataType = responseDataType;
			return this;
		}
		/// <summary>
		/// <see cref="ListViewModel.ImageMode"/>
		/// </summary>
		/// <param name="imageMode"></param>
		/// <returns></returns>
		public IListView<T> ImageMode(ImageMode imageMode)
		{
			this.Model.ImageMode = imageMode;
			return this;
		}
		/// <summary>
		/// <see cref="ListViewModel.ShowCount"/>
		/// </summary>
		/// <param name="showCount"></param>
		/// <returns></returns>
		public IListView<T> ShowCount(bool showCount)
		{
			this.Model.ShowCount = showCount;
			return this;
		}
		/// <summary>
		/// <see cref="ListViewModel.ItemHeaderSize"/>
		/// </summary>
		/// <param name="itemHeaderSize"></param>
		/// <returns></returns>
		public IListView<T> ItemHeaderSize(HeadingMode itemHeaderSize)
		{
			this.Model.ItemHeaderSize = itemHeaderSize;
			return this;
		}


		/// <summary>
		/// Sets the ListView model <see cref="ListViewModel.Bindings"/>.
		/// </summary>
		/// <param name="builder">The ListView bindings.</param>
		/// <returns>self</returns>
		public IListView<T> Bindings(Action<ListViewBindingsWrapper<T>> builder)
		{
			var b = new ListViewBindingsWrapper<T>();
			builder(b);
			this.Model.Bindings = b.Bindings;
			return this;
		}

		/// <summary>
		/// a list of listview features (LoadOnDemand, Sorting, Filtering, etc.)
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public IListView<T> Features(Action<ListViewFeatureBuilder<T>> builder)
		{
			var b = new ListViewFeatureBuilder<T>();
			builder(b);
			this.Model.Features = b.Features;
			return this;
		}


        /// <summary>
        /// <see cref="ListViewModel.LocalSchemaTransform"/>
        /// </summary>
        /// <param name="localSchemaTransform"></param>
        /// <returns></returns>
        public IListView<T> LocalSchemaTransform(bool localSchemaTransform)
        {
            this.Model.LocalSchemaTransform = localSchemaTransform;
            return this;
        }

		/// <summary>
		/// <see cref="ListViewModel.EnableUTCDates"/>
		/// </summary>
		/// <param name="enableUTCDates"></param>
		/// <returns></returns>
		public IListView<T> EnableUTCDates(bool? enableUTCDates)
		{
			this.Model.EnableUTCDates = enableUTCDates;
			return this;
		}

        /// <summary>
        /// <see cref="ListViewModel.GenerateCompactJSONResponse"/>
        /// </summary>
        /// <param name="compact"></param>
        /// <returns></returns>
        public IListView<T> GenerateCompactJSONResponse(bool compact)
        {
            this.Model.GenerateCompactJSONResponse = compact;
            return this;
        }

        /// <summary>
        /// <see cref="ListViewModel.DataBind()"/>
        /// </summary>
        /// <returns></returns>
        public IListView<T> DataBind()
        {
            this.Model.DataBind();
            return this;
        }

        /// <summary>
        /// The child layout
        /// </summary>
		/// <param name="layout"></param>
        /// <returns></returns>
        public ListView<T> ChildLayout(Action<ListViewChildLayoutBuilder<T>> layout)
        {
            var b = new ListViewChildLayoutBuilder<T>();
			layout(b);
			this.Model.ChildLayout = b.ChildLayout;
            return this;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="autoGenerateLayouts"></param>
        /// <returns></returns>
        public ListView<T> AutoGenerateLayouts(bool autoGenerateLayouts)
        {
            this.Model.AutoGenerateLayouts = autoGenerateLayouts;
            return this;
        }

		/// <summary>
		/// 
		/// </summary>
		/// <param name="lod"></param>
		/// <returns></returns>
		public IListView<T> LoadChildrenOnDemand(bool lod)
		{
			this.Model.LoadChildrenOnDemand = lod;
			return this;
		}

		#region Theme properties
		/// <summary>
		/// Get/sets the name of the swatch to apply to list items
		/// </summary>
		/// <param name="itemTheme">The new list item theme</param>
		/// <returns>This IListView</returns>
		public IListView<T> ItemTheme(string itemTheme)
		{
			this.Model.ItemTheme = itemTheme;
			return this;
		}
		/// <summary>
		/// Get/sets the name of the swatch to apply to list items
		/// </summary>
		/// <param name="searchTheme">The new search tray theme</param>
		/// <returns>This IListView</returns>
		public IListView<T> SearchTheme(string searchTheme)
		{
			this.Model.SearchTheme = searchTheme;
			return this;
		}
		/// <summary>
		/// Get/sets the name of the swatch to apply to the search tray
		/// </summary>
		/// <param name="searchFooterTheme">The new search tray footer theme</param>
		/// <returns>This IListView</returns>
		public IListView<T> SearchFooterTheme(string searchFooterTheme)
		{
			this.Model.SearchFooterTheme = searchFooterTheme;
			return this;
		}
		/// <summary>
		/// Get/sets the name of the swatch to apply to the footer bar of the search area
		/// </summary>
		/// <param name="countTheme">The new count theme</param>
		/// <returns>This IListView</returns>
		public IListView<T> CountTheme(string countTheme)
		{
			this.Model.CountTheme = countTheme;
			return this;
		}
		/// <summary>
		/// Get/sets the name of the swatch to apply to count bubbles in a sub page
		/// </summary>
		/// <param name="subPageHeaderTheme">The new header theme</param>
		/// <returns>This IListView</returns>
		public IListView<T> SubPageHeaderTheme(string subPageHeaderTheme)
		{
			this.Model.SubPageHeaderTheme = subPageHeaderTheme;
			return this;
		}
		/// <summary>
		/// Get/sets the name of the swatch to apply to list dividers (when rendered from source)
		/// </summary>
		/// <param name="listDividerTheme"></param>
		/// <returns>This IListView</returns>
		public IListView<T> ListDividerTheme(string listDividerTheme)
		{
			this.Model.ListDividerTheme = listDividerTheme;
			return this;
		}
		#endregion

		/// <summary>
		/// Get/sets the text of search tray when it is collapsed and empty to override the localized value.
		/// </summary>
		/// <param name="searchTrayExpandLabel"></param>
		/// <returns>This IListView</returns>
		public IListView<T> SearchTrayExpandLabel(string searchTrayExpandLabel)
		{
			this.Model.SearchTrayExpandLabel = searchTrayExpandLabel;
			return this;
		}

		/// <summary>
		/// Whether to bind to oData
		/// </summary>
		/// <param name="oData"></param>
		/// <returns></returns>
		public IListView<T> OData(bool oData)
		{
			this.Model.OData = oData;
			return this;
		}

		/// <summary>
		/// If this option is set to true, sub pages for local data are created the first time the list view is bound
		/// </summary>
		/// <param name="createSubPagesOnInit"></param>
		public IListView<T> CreateSubPagesOnInit(bool createSubPagesOnInit)
		{
			this.Model.CreateSubPagesOnInit = createSubPagesOnInit;
			return this;
		}

        #endregion // chained methods

        #region Public Methods
        /// <summary>
        /// renders the ListView on the Mvc View
        /// </summary>
        /// <returns></returns>
        public MvcHtmlString Render()
        {
            return MvcHtmlString.Create(new ListViewRenderer(this._helper, this.Model).Render());
        }
        #endregion // Public Methods
    }
    #endregion // ListView
}