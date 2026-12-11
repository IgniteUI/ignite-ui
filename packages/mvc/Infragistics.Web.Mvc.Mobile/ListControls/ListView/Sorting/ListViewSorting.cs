#region 
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.UI;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewSorting 
    /// <summary>
    /// class defining list view sorting options
    /// </summary>
	public class ListViewSorting : ListViewFeature, ITemplateFeature
    {
        #region Constants
        /// <summary>
        /// sort URL key
        /// </summary>
        public const string DEFAULT_SORT_KEY = "sort";
        /// <summary>
        /// ascending value 
        /// </summary>
        public const string DEFAULT_ASC_KEY = "asc";
        /// <summary>
        /// descending value 
        /// </summary>
        public const string DEFAULT_DESC_KEY = "desc";
        #endregion // Constants

        #region Constructor
        /// <summary>
        /// initialization with default values for ListViewSorting 
        /// </summary>
        public ListViewSorting()
        {
            //this.Type = OpType.Remote;
            this.SortUrlKey = ListViewSorting.DEFAULT_SORT_KEY;
            this.SortUrlKeyAscValue = ListViewSorting.DEFAULT_ASC_KEY;
            this.SortUrlKeyDescValue = ListViewSorting.DEFAULT_DESC_KEY;

            this.Presets = new List<SortingPreset>();
			this.AutoGenerateSortPresets = true;
            
            SetString("name", "Sorting");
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

		#region Type
		/// <summary>
        /// operation type - Local or Remote
        /// </summary>
        public OpType? Type 
        {
            get { return GetString("type") == null ? null : (OpType?)Enum.Parse(typeof(OpType), GetString("type"), true); }
            set { SetString("type", value == null ? null : value.ToString().ToLower()); }
		}
		#endregion

		#region CaseSensitive
		/// <summary>
        /// Sorting case sensitivity
        /// </summary>
        public bool? CaseSensitive
        {
            get { return GetBool("caseSensitive"); }
            set { SetBool("caseSensitive", value); }
		}
		#endregion

		#region SortState
		/// <summary>
		/// The index of the preset to start with selected; "default" for all.
		/// </summary>
		public string SortState
		{
			get { return GetString("sortState"); }
			set { SetString("sortState", value); }
		}
		#endregion

		#region AutoGenerateSortPresets
		/// <summary>
		/// When true, and presets array is null, a preset will be generated for every binding
        /// </summary>
		public bool? AutoGenerateSortPresets 
        {
			get { return GetBool("autoGenerateSortPresets"); }
			set { SetBool("autoGenerateSortPresets", value); }
		}
		#endregion

		#region ShowGrouping
		/// <summary>
		/// Whether the first sorted field will have groups inserted into the list
		/// </summary>
		public bool? ShowGrouping
		{
			get { return GetBool("showGrouping"); }
			set { SetBool("showGrouping", value); }
		}
		#endregion

		#region GroupComparerFunction
		/// <summary>
		/// Specifies a custom group by function, which accepts the first and the second value to compare and returns bool if they are in the same group
		/// </summary>
		public string GroupComparerFunction
		{
			get { return GetString("groupComparerFunction"); }
			set { SetString("groupComparerFunction", value); }
		}
		#endregion // GroupComparerFunction

		#region GroupNameFunction
		/// <summary>
		/// Specifies a custom group name function which returns the group name that should be displayed
		/// </summary>
		public string GroupNameFunction
		{
			get { return GetString("groupNameFunction"); }
			set { SetString("groupNameFunction", value); }
		}
		#endregion // CustomNameFunction

		#region DividerTemplate
		string _dividerTemlate;
		/// <summary>
		/// IG style template that will be used to render list dividers.  
		/// Renders with a data object containg 'Count' and 'Name' key/value pairs
		/// </summary>
		public string DividerTemplate
		{
			get { return GetString("dividerTemplate"); }
			set { SetString("dividerTemplate", value); _dividerTemlate = value; }
		}
		/// <summary>
		/// Selector pointing to html element whose child elements will be used as the divider template, if the 
		/// DividerTemplate is not set.  This container should be hidden from view by the developer on the page.
		/// </summary>
		public string DividerTemplateContainerSelector
		{
			get;
			set;
		}
		#endregion // DividerTemplate

		#region SortUrlKey
		/// <summary>
        /// Sort URL key encoded in the GET request (when sorting is configured remotely)
        /// </summary>
        public string SortUrlKey 
        {
            get { return GetString("sortUrlKey"); }
            set { SetString("sortUrlKey", value); }
        }
		#endregion

		#region SortUrlKeyAscValue
		/// <summary>
        /// ascending value name in the URL params . ?sort(col1)=SortUrlKeyAscValue
        /// </summary>
        public string SortUrlKeyAscValue 
        {
            get { return GetString("sortUrlKeyAscValue"); }
            set { SetString("sortUrlKeyAscValue", value); }
        }
		#endregion

		#region SortUrlKeyDescValue
		/// <summary>
        /// descending value name in the url params . Example ?sort(col1)=SortUrlKeyDescValue
        /// </summary>
        public string SortUrlKeyDescValue 
        {
            get { return GetString("sortUrlKeyDescValue"); }
            set { SetString("sortUrlKeyDescValue", value); }
        }
		#endregion

		#region SortPresetsLabel
		/// <summary>
		/// The text that is displayed above the sort presets
		/// </summary>
		public string SortPresetsLabel
		{
			get { return GetString("sortPresetsLabel"); }
			set { SetString("sortPresetsLabel", value); }
		}
		#endregion

		#region Presets
		/// <summary>
		/// a list of preset objects that define sorted states
        /// </summary>
        public List<SortingPreset> Presets 
        {
			get { return GetIEnumerable<List<SortingPreset>>("presets"); }
			set { SetIEnumerable("presets", value); }
		}
		#endregion 

		#region SortedFields
		/// <summary>
		/// A list of the sorted fields for this preset
		/// </summary>
		public List<ListViewSortedField> SortedFields
		{
			get { return GetIEnumerable<List<ListViewSortedField>>("sortedFields"); }
			set { SetIEnumerable("sortedFields", value); }
		}
		#endregion // SortedFields

		#region GroupingSettings
		/// <summary>
		/// A group of setting that controls how grouping appears for default fields and all presets
		/// </summary>
		public GroupingSettingsModel GroupingSettings
		{
			get { return GetModel<GroupingSettingsModel>("groupingSettings"); }
			set { SetModel("groupingSettings", value); }
		}
		#endregion // GroupingSettings

		#endregion // Public Properties

		#region JsonFromModelStore
		/// <summary>
		/// Serializes the internal model store into json.
		/// </summary>
		/// <param name="store">The model store.</param>
		/// <returns>The result of the serialization.</returns>
		protected override string JsonFromModelStore(IDictionary<string, object> store)
		{
			if (store.ContainsKey("autoGenerateSortPresets"))
				store["autoGenerateSortPresets"] = false;
			else
				store.Add("autoGenerateSortPresets", false);
			return base.JsonFromModelStore(store);
		}
		#endregion

		#region AutoGenerateSortPresetsResolved
		private bool AutoGenerateSortPresetsResolved
		{
			get
			{
				if (this.AutoGenerateSortPresets == null)
					return false;
				return (bool)this.AutoGenerateSortPresets;
			}
		}
		#endregion

		#region Generate Presets
		private void GeneratePresets(IListViewModel listView)
		{
			foreach (string key in listView.Bindings.AllKeys)
			{
				SortingPreset preset = this.Presets.Find(p => p.SortedFields.Count > 0 && p.SortedFields[0].FieldName == key);
				if (preset == null)
				{
					preset = new SortingPreset();
					preset.Text = key;
					preset.SortedFields.Add(new ListViewSortedField());
					preset.SortedFields[0].FieldName = key;
					preset.SortedFields[0].Direction = SortMode.Ascending;
					this.Presets.Add(preset);
				}
			}
		}
		#endregion

		#region TransformDataSource
		/// <summary>
        /// apply a LINQ OrderBy clause
        /// </summary>
        /// <param name="queryString"></param>
		/// <param name="listView"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(NameValueCollection queryString, IListViewModel listView, out IQueryable queryable)
        {
            List<SortExpression> expressions = new List<SortExpression>();
            List<SortExpression> initialExpressions = new List<SortExpression>();
			if (this.AutoGenerateSortPresetsResolved)
				GeneratePresets(listView);
            string layout = queryString["layout"];
			if ((layout == null && listView is IListViewChildLayoutModel)
				|| (layout != null && listView is IListViewChildLayoutModel && layout != ((IListViewChildLayoutModel)listView).Key))
            {
				queryable = (IQueryable)listView.DataSource;
                return;
            }
            // check the query string for sorting expressions
            SortingExtensions.BuildExpressions(expressions, queryString, this.SortUrlKey);
            if (layout == null && this.Type == OpType.Remote)
            {
                this.BuildInitialExpressions(initialExpressions);
            }
			queryable = ((IQueryable)listView.DataSource);
            if (expressions.Count > 0) 
            {
				FilterOutDividers(listView, out queryable, queryString);
				queryable = queryable.OrderBy(expressions);
            }
            else if (initialExpressions.Count > 0)
            {
				FilterOutDividers(listView, out queryable, null);
				queryable = queryable.OrderBy(initialExpressions);
            } 
			else
			{
				bool hasFiltering = false;
				foreach (ListViewFeature feature in listView.Features)
				{
					if (feature is ListViewFiltering)
					{
						hasFiltering = true;
						break;
					}
				}
				if (!string.IsNullOrEmpty(listView.Bindings.IsDividerKey) && !hasFiltering)
					this.SetString("filterExprUrlKey", ListViewFiltering.DEFAULT_FILTER_KEY);
				queryable = (IQueryable)listView.DataSource;
			}
        }

        internal void BuildInitialExpressions(List<SortExpression> expressions)
        {
			List<ListViewSortedField> sortedFields = new List<ListViewSortedField>();
			if (this.SortState == null || this.SortState.ToLower() == "default")
				sortedFields = this.SortedFields;
			else
			{
				int index = -1;
				if (int.TryParse(this.SortState, out index))
				{
					if (index < this.Presets.Count)
						sortedFields = this.Presets[index].SortedFields;
				}
			}
			foreach (ListViewSortedField cs in sortedFields)
			{
				if (cs.Direction != SortMode.None)
				{
					SortExpression e = new SortExpression();
					e.Key = cs.FieldName;
					e.Logic = "AND";
					e.Mode = cs.Direction;
					expressions.Add(e);
				}
			}
        }

		private void FilterOutDividers(IListViewModel listView, out IQueryable queryable, NameValueCollection queryString)
		{
			queryable = ((IQueryable)listView.DataSource);
			bool hasFiltering = false;
			foreach (ListViewFeature feature in listView.Features)
			{
				if (feature is ListViewFiltering)
				{
					hasFiltering = true;
					break;
				}
			}
			if (!string.IsNullOrEmpty(listView.Bindings.IsDividerKey) && !hasFiltering)
			{
				this.SetString("filterExprUrlKey", ListViewFiltering.DEFAULT_FILTER_KEY);
				bool needsFiltering = false;
				if (queryString != null)
					foreach (string key in queryString.Keys)
					{
						if (!string.IsNullOrEmpty(key) && key.StartsWith(ListViewFiltering.DEFAULT_FILTER_KEY) && key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "") == listView.Bindings.IsDividerKey)
						{
							needsFiltering = true;
							break;
						}
					}
				else
					needsFiltering = true;
				if (needsFiltering)
				{
					List<ListViewFilterExpression> filters = new List<ListViewFilterExpression>();
					ListViewFilterExpression filterOutDividers = new ListViewFilterExpression();
					filterOutDividers.Logic = "and";
					filterOutDividers.Key = listView.Bindings.IsDividerKey;
					filterOutDividers.Condition = "False";
					filterOutDividers.Expr = "false";
					filters.Add(filterOutDividers);
					ListViewFiltering filtering = new ListViewFiltering();
					queryable = queryable.Where(filtering.BuildPredicate(filters, listView), new object[0]);
				}
			}
		}
        
        #endregion // TransformDataSource

		#region HtmlFromModelStore
		/// <summary>
		/// overrides the base definition to exclude some properties
		/// </summary>
		/// <param name="key"></param>
		/// <param name="store"></param>
		/// <returns></returns>
		protected override IDictionary<string, object> HtmlFromModelStore(string key, IDictionary<string, object> store)
		{
			if (!string.IsNullOrEmpty(this.DividerTemplate))
			{
				_dividerTemlate = this.DividerTemplate;
				store.Remove("dividerTemplate");
			}
			return base.HtmlFromModelStore(key, store);
		}
		#endregion


		#region ITemplateFeature Members
		object ITemplateFeature.RenderTemplates(System.Web.Mvc.TagBuilder ul, string ulSelector)
		{
			object returnVal = null;
			if (!string.IsNullOrEmpty(_dividerTemlate) || !string.IsNullOrEmpty(DividerTemplateContainerSelector))
			{
				string selector = ulSelector;
				if (!string.IsNullOrEmpty(_dividerTemlate))
				{
					System.Web.Mvc.TagBuilder li = new System.Web.Mvc.TagBuilder("li");
					li.MergeAttribute("style", "display:none;");
					li.MergeAttribute("data-" + MobileModelBase.JQueryMobileNamespace + "role", "dividerTemplate");
					li.InnerHtml = _dividerTemlate;
					ul.InnerHtml += li.ToString(System.Web.Mvc.TagRenderMode.Normal);
					selector += ".find(\":jqmData(role='dividerTemplate')\")";
				}
				else
				{
					selector = "$('" + this.DividerTemplateContainerSelector + "')";
				}
				returnVal = new Pair(selector, "sortingDividerTemplate");
			}
			return returnVal;
		}

		#endregion
	}
    #endregion //ListViewSorting
}