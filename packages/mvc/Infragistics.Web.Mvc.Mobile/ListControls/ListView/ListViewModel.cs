#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Collections.Specialized;
using System.Linq;
using System.Data.Linq;
using System.Linq.Expressions;
using System.Web;
using System.Web.Mvc;
using System.Data;
using System.IO;
using System.Text;
using System.Reflection;
using System.Runtime.Serialization.Json;
using System.Web.Script.Serialization;
using System.ComponentModel.DataAnnotations;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewModel
    /// <summary>
    /// model class describing all options of the lsit view, including data binding logic, etc. 
    /// </summary>
    [Serializable]
	public class ListViewModel : MobileModelWidgetBase, IListViewModel
    {
        #region Constants
        /// <summary>
        /// default property name holding the data records in the response JSON
        /// </summary>
        public const string DEFAULT_RESPONSE_KEY = "Records";
        #endregion

        #region Members
        private IQueryable _originalDataSource = null;
        #endregion

        #region Constructor
        /// <summary>
        /// constructor - initializes all values to their defaults, if the default value differs from the default for the type 
        /// </summary>
		public ListViewModel()
        {
            // initialize default values (just the necessary ones)
            this.AutoGenerateLayouts = true;

            this.ResponseDataKey = ListViewModel.DEFAULT_RESPONSE_KEY;

            // A.T. 4 April 2011 - changing default value to false so that JSON always get sent as key/value pairs - because it covers most of the use cases
            this.GenerateCompactJSONResponse = false;

            this.Features = new List<ListViewFeature>();
            //this.UpdateUrl = null;

			this.EnableUTCDates = true;
        }
        #endregion

        #region Public properties

		/// <summary>
		/// Whether the list view should appear inset in the page
		/// <see cref="IListViewModel.Inset"/>
		/// </summary>
		public bool? Inset
		{
			get { return GetBool("inset"); }
			set { SetBool("inset", value); }
		}
		/// <summary>
		/// Indicates if an ol or ul should be used as the main element for a databound list
		/// <see cref="IListViewModel.NumberedList"/>
		/// </summary>
		public bool? NumberedList
		{
			get { return GetBool("numberedList"); }
			set { SetBool("numberedList", value); }
		}

		/// <summary>
		/// IG templating style template that will be used to render list items
		/// <see cref="IListViewModel.ItemTemplate"/>
		/// </summary>
		public string ItemTemplate
		{
			get { return GetString("itemTemplate"); }
			set { SetString("itemTemplate", value); }
		}
		/// <summary>
		/// IG templating style template that will be used to render details about list items in a sub page
		/// <see cref="IListViewModel.ItemDetailsTemplate"/>
		/// </summary>
		public string ItemDetailsTemplate
		{
			get { return GetString("itemDetailsTemplate"); }
			set { SetString("itemDetailsTemplate", value); }
		}
		/// <summary>
		/// Selector pointing to html element whose child elements will be used as the item template, if the ItemTemplate
		/// is not set.  This container should be hidden from view by the developer on the page.
		/// </summary>
		public string ItemTemplateContainerSelector { get; set; }
		/// <summary>
		/// Selector pointing to html element whose child elements will be used as the item details template, if the 
		/// ItemDetailsTemplate is not set.  This container should be hidden from view by the developer on the page.
		/// </summary>
		public string ItemDetailsTemplateContainerSelector { get; set; }

        /// <summary>
        /// data source - actual data (should implement IQueryable)
        /// <see cref="IListViewModel.DataSource"/>
        /// </summary>
        public object DataSource
        {
            get { return GetValue<object>("dataSource"); }
            set { SetValue<object>("dataSource", value); }
        }

        internal IQueryable OriginalDataSource
        {
            get { return this._originalDataSource; }
            set { this._originalDataSource = value as IQueryable; }
        }

        /// <summary>
        /// caches the current model type, so that when hierarchical records are traversed recursively, 
        /// we don't call GetType() for every record's children, recursively. since GetType() is slow. 
        /// </summary>
        internal Type ModelType
        {
            get;
            set;
        }

        internal bool DidGenerateColumns
        {
            get;
            set;
        }

        /// <summary>
        /// URL that will be used to fetch data if DataSource is not defined, or for subsequent calls to paging, sorting, filtering, etc. 
        /// <see cref="IListViewModel.DataSourceUrl"/>
        /// </summary>
        public string DataSourceUrl
        {
            get { return GetString("dataSourceUrl"); }
            set { SetString("dataSourceUrl", value); }
        }

        /// <summary>
        /// type of the ClientDataSource. See the ClientDataSourceType enum
        /// <see cref="IListViewModel.ClientDataSourceType"/>
        /// </summary>
        public ClientDataSourceType ClientDataSourceType
        {
            get { return GetString("clientDataSourceType") == null ? ClientDataSourceType.NotSet : (ClientDataSourceType)Enum.Parse(typeof(ClientDataSourceType), GetString("clientDataSourceType"), true); }
            set { SetString("clientDataSourceType", value.ToString().ToLower()); }
        }
        /// <summary>
        /// property in the response which holds the records array
        /// <see cref="IListViewModel.ResponseDataKey"/>
        /// </summary>
        public string ResponseDataKey
        {
            get { return GetString("responseDataKey"); }
            set { SetString("responseDataKey", value); }
        }

		/// <summary>
		/// the type of data in response
		/// <see cref="IListViewModel.ResponseDataType"/>
		/// </summary>
		public string ResponseDataType
		{
			get { return GetString("responseDataType"); }
			set { SetString("responseDataType", value); }
		}

		/// <summary>
		/// Whether to show no image, an icon, or a thumbnail
		/// <see cref="IListViewModel.ImageMode"/>
		/// </summary>
		public ImageMode ImageMode
		{
			get { return GetString("imageMode") == null ? ImageMode.None : (ImageMode)Enum.Parse(typeof(ImageMode), GetString("imageMode"), true); }
			set { SetString("imageMode", value.ToString().ToLower()); }
		}
		/// <summary>
		/// Whether to show a count bubble
		/// <see cref="IListViewModel.ShowCount"/>
		/// </summary>
		public bool? ShowCount
		{
			get { return GetBool("showCount"); }
			set { SetBool("showCount", value); }
		}
		/// <summary>
		/// Whether to show no heading tag in the LI.  Can be H1 to H6 depending upon value.
		/// <see cref="IListViewModel.ItemHeaderSize"/>
		/// </summary>
		public HeadingMode ItemHeaderSize
		{
			get { return GetString("itemHeaderSize") == null ? HeadingMode.None : StringToHeadingMode(GetString("itemHeaderSize")); }
			set { SetString("itemHeaderSize", HeadingModeToString(value)); }
		}


		/// <summary>
		/// Gets or sets the data binding properties.
		/// </summary>
		/// <value>The data binding properties.</value>
		public ListViewBindings Bindings
		{
			get
			{
				return GetModel<ListViewBindings>("bindings");
			}
			set
			{
				SetModel("bindings", value);
			}
		}
		internal List<string> BindingsKeys { get; set; }

        /// <summary>
        /// this will be always seto to False in the MVC Wrapper. This means that the $.ig.DataSource Client control will not
        /// apply any schema locally ! 
        /// <see cref="IListViewModel.LocalSchemaTransform"/>
        /// </summary>
		public bool? LocalSchemaTransform
		{
			get { return GetBool("localSchemaTransform"); }
			set { SetBool("localSchemaTransform", value); }
		}

		/// <summary>
		/// <see cref="IListViewModel.EnableUTCDates"/>
		/// </summary>
		public bool? EnableUTCDates
		{
			get { return GetBool("enableUtcDates"); }
			set { SetBool("enableUtcDates", value); }
		}

        /// <summary>
        /// <see cref="IListViewModel.GenerateCompactJSONResponse"/>
        /// </summary>
        public bool? GenerateCompactJSONResponse
        {
            get { return GetBool("generateCompactJSONResponse"); }
            set { SetBool("generateCompactJSONResponse", value); }
        }

		/// <summary>
		/// The text displayed in the search tray footer when it is collapsed and all the states are default.
		/// If null, uses $.ig.mobileListView.locale.searchTrayExpandLabel	
		/// <see cref="IListViewModel.SearchTrayExpandLabel"/>
		/// </summary>
		public string SearchTrayExpandLabel
		{
			get { return GetString("searchTrayExpandLabel"); }
			set { SetString("searchTrayExpandLabel", value); }
		}

		/// <summary>
		/// Whether the list view is binding to oData service through remote data
		/// <see cref="IListViewModel.Inset"/>
		/// </summary>
		public bool? OData
		{
			get { return GetBool("odata"); }
			set { SetBool("odata", value); }
		}

		#region Theme properties
		/// <summary>
		/// The name of the swatch to apply to list items
		/// </summary>
		public string ItemTheme
		{
			get { return GetString("itemTheme"); }
			set { SetString("itemTheme", value); }
		}
		/// <summary>
		/// The name of the swatch to apply to list items
		/// </summary>
		public string SearchTheme
		{
			get { return GetString("searchTheme"); }
			set { SetString("searchTheme", value); }
		}
		/// <summary>
		/// The name of the swatch to apply to the search tray
		/// </summary>
		public string SearchFooterTheme
		{
			get { return GetString("searchFooterTheme"); }
			set { SetString("searchFooterTheme", value); }
		}
		/// <summary>
		/// The name of the swatch to apply to the footer bar of the search area
		/// </summary>
		public string CountTheme
		{
			get { return GetString("countTheme"); }
			set { SetString("countTheme", value); }
		}
		/// <summary>
		/// The name of the swatch to apply to count bubbles in a sub page
		/// </summary>
		public string SubPageHeaderTheme
		{
			get { return GetString("subPageHeaderTheme"); }
			set { SetString("subPageHeaderTheme", value); }
		}
		/// <summary>
		/// The name of the swatch to apply to list dividers (when rendered from source)
		/// </summary>
		public string ListDividerTheme
		{
			get { return GetString("listDividerTheme"); }
			set { SetString("listDividerTheme", value); }
		}
		#endregion

		/// <summary>
		/// If this option is set to true, sub pages for local data are created the first time the list view is bound
		/// </summary>
		public bool? CreateSubPagesOnInit
		{
			get { return GetBool("createSubPagesOnInit"); }
			set { SetBool("createSubPagesOnInit", value); }
		}

        /// <summary>
        /// 
        /// </summary>
        public HtmlHelper HtmlHelper { get; set; }

        /// <summary>
        /// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
        /// </summary>
        /// <param name="store"></param>
        /// <returns></returns>
        protected override string JsonFromModelStore(IDictionary<string, object> store)
        {
            if (store.Count == 0)
                // null representations are not placed as properties in the parent object
                return null;

            StringBuilder builder = new StringBuilder();

            JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
            // serialize what's been set to DataSource directly. 
            this.ClientDataSourceType = ClientDataSourceType.JSON;

            if (!string.IsNullOrEmpty(this.DataSourceUrl))
            {
                if (this.DataView != null)
                {
                    builder.Append("dataSourceUrl: '" + this.DataSourceUrl + "',");
                    builder.Append("dataSource: " + serializer.Serialize(this.DataView.Data) + ",");
                }
                else
                {
                    builder.Append("dataSource: '" + this.DataSourceUrl + "',");
                }
            }
            else if (this.DataView != null)
            {
                builder.Append("dataSource: " + serializer.Serialize(this.DataView.Data) + ",");
            }

            if (this.ClientDataSourceType != ClientDataSourceType.NotSet && this.DataView != null)
            {
                builder.Append("dataSourceType: '" + this.GetDataSourceType(this.ClientDataSourceType) + "',");
            }
            builder.Append("autoGenerateLayouts: false,");

            foreach (var kvp in store)
            {
                if (kvp.Key == "dataSourceUrl" || kvp.Key == "dataSource" ||
                    kvp.Key == "clientDataSourceType" || kvp.Key == "autoGenerateLayouts")
                {
                    continue;
                }
                string val;
                if (kvp.Value == null)
                {
                    // this value has explicitly been set to null so we should preserve it
                    val = this.JsonFromString(null);
                }
                else
                {
                    val = this.JsonFromObject(kvp.Value);
                }

                // null representations are not placed as properties in the parent object
                if (val != null)
                {
                    builder.AppendFormat("{0}: {1}, ", kvp.Key, val);
                }
            }

            string res = builder.ToString().TrimEnd(',', ' ');

            if (string.IsNullOrEmpty(res))
                // null representations are not placed as properties in the parent object
                return string.Empty;
            else
                return string.Format("{{ {0} }}", res);
        }

		/// <summary>
		/// overrides the base definition to exclude some properties
		/// </summary>
		/// <param name="key">The key to store a non top level in the dictionary</param>
		/// <param name="store">The model store.</param>
		/// <returns>The result of the serialization.</returns>
		protected override IDictionary<string, object> HtmlFromModelStore(string key, IDictionary<string, object> store)
		{
			this.EnsureClientEvents(store, false);
			IDictionary<string, object> htmlAtts = new Dictionary<string, object>();
			if (store.Count == 0)
				return htmlAtts;

			string jqmNS = "data-";
			if (!string.IsNullOrEmpty(JQueryMobileNamespace))
				jqmNS += JQueryMobileNamespace;
			JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
			// serialize what's been set to DataSource directly. 
			this.ClientDataSourceType = ClientDataSourceType.JSON;

			if (!string.IsNullOrEmpty(this.DataSourceUrl))
			{
				if (this.DataView != null)
				{
					htmlAtts.Add(jqmNS + "data-source-url", this.DataSourceUrl);
					htmlAtts.Add(jqmNS + "data-source", this.ID + "_data");
				}
				else
				{
					htmlAtts.Add(jqmNS + "data-source", this.DataSourceUrl);
				}
			}
			else if (this.DataView != null)
			{
				htmlAtts.Add(jqmNS + "data-source", this.ID + "_data");
			}

			if (this.ClientDataSourceType != ClientDataSourceType.NotSet && this.DataView != null)
			{
				htmlAtts.Add(jqmNS + "data-source-type", this.GetDataSourceType(this.ClientDataSourceType));
			}
			htmlAtts.Add(jqmNS + "auto-generate-layouts", false);
			foreach (var kvp in store)
			{
				if (kvp.Key == "dataSourceUrl" || kvp.Key == "dataSource" ||
					kvp.Key == "clientDataSourceType" || kvp.Key == "autoGenerateLayouts" || kvp.Key == "childLayout" || kvp.Key == "itemTemplate" || kvp.Key == "itemDetailsTemplate")
				{
					continue;
				}
				else if (kvp.Key == "features")
				{
					foreach (ListViewFeature feature in kvp.Value as List<ListViewFeature>)
					{
						htmlAtts.Add(jqmNS + ToJqmAttributeString(feature.Name).Substring(1), "true");
						object representation = HtmlStringFromObject("", feature);
						if (representation is IDictionary<string, object>)
						{
							foreach (var kvp_sub in (IDictionary<string, object>)representation)
							{
								htmlAtts.Add(kvp_sub);
							}
						}
					}
				}
				else
				{
					object representation;
					if (kvp.Value == null)
						// this value has explicitly been set to null so we should preserve it
						representation = HtmlStringFromString(null);
					else
						representation = HtmlStringFromObject(kvp.Key, kvp.Value);
					if (representation is string)
						htmlAtts.Add(jqmNS + ToJqmAttributeString(kvp.Key), representation);
					else if (representation is IDictionary<string, object>)
					{
						foreach (var kvp_sub in (IDictionary<string, object>)representation)
						{
							htmlAtts.Add(kvp_sub);
						}
					}
				}
			}

			return htmlAtts;

			/*if (store.Count == 0)
				// null representations are not placed as properties in the parent object
				return null;

			StringBuilder builder = new StringBuilder();


			foreach (var kvp in store)
			{
				if (kvp.Key == "dataSourceUrl" || kvp.Key == "dataSource" ||
					kvp.Key == "clientDataSourceType" || kvp.Key == "autoGenerateLayouts")
				{
					continue;
				}
				string val;
				if (kvp.Value == null)
				{
					// this value has explicitly been set to null so we should preserve it
					val = this.JsonFromString(null);
				}
				else
				{
					val = this.JsonFromObject(kvp.Value);
				}

				// null representations are not placed as properties in the parent object
				if (val != null)
				{
					builder.AppendFormat("{0}: {1}, ", kvp.Key, val);
				}
			}

			string res = builder.ToString().TrimEnd(',', ' ');

			if (string.IsNullOrEmpty(res))
				// null representations are not placed as properties in the parent object
				return string.Empty;
			else
				return string.Format("{{ {0} }}", res);*/
		}

        /// <summary>
        /// the DataView property contains the filtered and transformed data records after data binding and all feature transformations
        /// have been applied
        /// /// <see cref="IListViewModel.DataView"/>
        /// </summary>
        public LargeJsonResult DataView { get; set; }

        #region Features
        /// <summary>
        /// a list of listview features
        /// </summary>
        public List<ListViewFeature> Features
        {
            get { return GetIEnumerable<List<ListViewFeature>>("features"); }
            set { SetIEnumerable("features", value); }
        }
        #endregion //Features

		#region ChildLayout
		/// <summary>
        /// The Child layout
        /// </summary>
		public ListViewChildLayoutModel ChildLayout
        {
			get
			{
				return ((IListViewModel)this).ChildLayout as ListViewChildLayoutModel;
				//return GetModel<ListViewChildLayoutModel>("childLayout");
				/*List<IListViewModel> child = GetIEnumerable<List<IListViewModel>>("childLayout");
				if (child.Count == 0)
					return null;
				return child[0];*/

			}
			set
			{
				((IListViewModel)this).ChildLayout = value;
				//SetModel<ListViewChildLayoutModel>("childLayout", value as ListViewChildLayoutModel); 
				/*List<IListViewModel> child = new List<IListViewModel>();
				child.Add(value);
				SetIEnumerable<List<IListViewModel>>("childLayout", child);*/
			}
        }
		IListViewChildLayoutModel IListViewModel.ChildLayout
		{
			get
			{
				return GetModel<ListViewChildLayoutModel>("childLayout");
				/*List<IListViewModel> child = GetIEnumerable<List<IListViewModel>>("childLayout");
				if (child.Count == 0)
					return null;
				return child[0];*/

			}
			set
			{
				SetModel<ListViewChildLayoutModel>("childLayout", value as ListViewChildLayoutModel);
				/*List<IListViewModel> child = new List<IListViewModel>();
				child.Add(value);
				SetIEnumerable<List<IListViewModel>>("childLayout", child);*/
			}
		}
        #endregion

		#region LoadOnDemand
		/// <summary>
		/// load on demand support
		/// </summary>
		public bool? LoadChildrenOnDemand
		{
			get
			{
				return GetInt("initialDataBindDepth") > -1 ? true : false;
			}
			set
			{
				if (value == true)
				{
					SetInt("initialDataBindDepth", 0);
				}
				else
				{
					SetInt("initialDataBindDepth", -1);
				}

			}
		}
		#endregion
		

        #region AutoGenerateLayouts
        /// <summary>
        /// auto generates layouts from the Model's dataSource that's passed
        /// </summary>
        public bool? AutoGenerateLayouts
        {
            get
            {
                return GetBool("autoGenerateLayouts");
            }
            set
            {
                SetBool("autoGenerateLayouts", value);
            }
        }
        #endregion

        #endregion

        #region DataBind
        /// <summary>
        /// performs data binding and calls TransformDataSource on all features
        /// after that, sets the resulting IQueryable to the DataView property
        /// </summary>
        public void DataBind()
        {
            this.OriginalDataSource = this.DataSource as IQueryable;
            this.DataBindInternal();

            if (this.DataSource == null)
            {
                return; // nothing to bind to
            }
            IQueryable queryable = this.DataSource as IQueryable;

            // first check if we want to AutoGenerateLayouts (false by default)
            if ((this.ChildLayout == null || !(this.ChildLayout is IListViewChildLayoutModel) || string.IsNullOrEmpty(((IListViewChildLayoutModel)this.ChildLayout).Key)) && this.AutoGenerateLayouts == true)
            {
                this.GenerateLayouts();
            }

			if (this.ChildLayout != null && this.ChildLayout is IListViewChildLayoutModel && !string.IsNullOrEmpty(((IListViewChildLayoutModel)this.ChildLayout).Key))
            {
                // for each layout, check if AutoGenerateColumns is true, and generate columns for it recursively
                this.GenerateLayoutBindingsRecursive(this);
                List<object> records = new List<object>();
                this.RenderHierarchicalQueryable(queryable);
            }
            else
            {
                this.RenderFlatQueryable(queryable);
            }
        }

        /// <summary>
        /// data binding for hierarchies. Example: 
        /// </summary>
        /// <param name="path"></param>
        /// /// <param name="layout"></param>
        public void DataBind(string path, string layout)
        {
			// find the layout to which we are binding
			ListViewChildLayoutModel layoutModel = null;
			IListViewModel rootLayouts = this.ChildLayout;
			bool layoutIsRoot = false;
			object pkval = null;
			if (this is ListViewChildLayoutModel && ((ListViewChildLayoutModel)this).Key == layout)
			{
				layoutModel = this as ListViewChildLayoutModel;
				layoutIsRoot = true;
			}
			else
			{
				// 1. convert the primary keys based on the column data types
				layoutModel = this.FindLayout(layout, rootLayouts);
			}

			if (path != null)
			{
				// parse path
				// TODO: extract the separator as a property in the list view model (Layout)
				string[] pathKeys = path.Split('/');
				// the last key denotes the layout name
				//string layout = pathKeys[pathKeys.Length - 1].Substring(1, pathKeys[pathKeys.Length - 1].Length - 2);

				Dictionary<string, object> primaryKeys = new Dictionary<string, object>();
				// object[] primaryKeyValues = new object[primaryKeys.Length];

				for (int i = 0; i < pathKeys.Length; i++)
				{
					//TODO: extract this as a property
					string[] tmp = pathKeys[i].Split(':');
					primaryKeys[tmp[0]] = tmp[1];
				}

				if (layoutModel == null)
				{
					throw new Exception("ChildLayout: " + layout + " not found!");
				}

				string[] keys;
				object[] pkvals;

				// construct the foreign key
				string primaryKey = layoutModel.Bindings.ForeignKey != null ? layoutModel.Bindings.ForeignKey : layoutModel.Bindings.PrimaryKey;
				object primaryKeyVal = null;
				if (layoutIsRoot)
				{
					pkval = primaryKeys[layoutModel.Bindings.ForeignKey];
				}
				else
				{
					pkval = this.MatchRelation(primaryKey, primaryKeys, this, layout);
				}

				// get the type of the primary key
				// first check if it is defined in the bindings collection
				if (primaryKey == layoutModel.Bindings.CountKeyBinding.FieldName)
					primaryKeyVal = Int32.Parse(pkval as string);
				else if (layoutModel.Bindings.CustomBindings.Count > 0)
				{
					foreach (ListViewCustomBinding binding in layoutModel.Bindings.CustomBindings)
					{
						if (binding.FieldName == primaryKey)
						{
							if (binding.DataType == "number")
								primaryKeyVal = Int32.Parse(pkval as string);
							primaryKeyVal = pkval;
							break;
						}
					}
				}
				else
					primaryKeyVal = pkval;

				// if it is not present in the bindings, infer it from the data source object

				// extract those classes separately so that the ListViewModel doesn't depend on the ListViewFiltering
				// 2. filter the data source based on primary keys
				IQueryable queryable = this.DataSource as IQueryable;

				if (primaryKey.IndexOf(",") != -1)
				{
					keys = primaryKey.Split(',');
					pkvals = ((string)pkval).Split(',');

					for (int i = 0; i < keys.Length; i++)
					{
						pkvals[i] = this.MatchRelation(keys[i], primaryKeys, this, layout);
					}
				}
				else
				{
					keys = new string[1];
					keys[0] = primaryKey;

					pkvals = new object[1];
					pkvals[0] = pkval;
				}

				List<ListViewFilterExpression> expressions = new List<ListViewFilterExpression>();

				for (int i = 0; i < keys.Length; i++)
				{
					ListViewFilterExpression f = new ListViewFilterExpression();
					f.Key = keys[i];
					f.Logic = "AND";
					f.Condition = "equals";
					f.Expr = pkvals[i] as string;
					expressions.Add(f);
				}
				ListViewFiltering filtering = new ListViewFiltering();

				/* DAY 3/30/12 107379- When LoadChildrenOnDemand is true the 3th level list view is not loaded */
				queryable = queryable.Where(filtering.BuildPredicate(expressions, layoutModel), new object[0]);
				this.DataSource = queryable;
			}
			// else
			// {
			//     this.DataSource = this.DataSource as IQueryable;
			// }
			// need to set this.Columns and this.Features, as well as all current (this) model options from the base layout down
			// Memberwise clone ?


			this.Bindings = layoutModel.Bindings;
			this.Features = layoutModel.Features;
			this.ChildLayout = layoutModel.ChildLayout;

			// 3. finally call DataBind
			this.DataBind();
        }

		internal object MatchRelation(string primaryKey, Dictionary<string, object> primaryKeys, IListViewModel layout, string layoutKey)
		{
			// find the key of the layout, which has a child layout with key of "primaryKey"
			string parent_fk = null;
			object parent_fkval = null;
			IListViewChildLayoutModel model = layout.ChildLayout;

			if (layout.ChildLayout is IListViewChildLayoutModel && !string.IsNullOrEmpty(layout.ChildLayout.Key))
			{
				if (((model.Bindings.ForeignKey != null && model.Bindings.ForeignKey == primaryKey) || model.Bindings.PrimaryKey == primaryKey)
					&& layoutKey == model.Key)
				{
					parent_fk = layout.Bindings.PrimaryKey;
					//if (parent_fk == null)
					//{
					//    parent_fk = layout.PrimaryKey;
					//}
					parent_fkval = primaryKeys[parent_fk];
				}
				else if (!string.IsNullOrEmpty(model.ChildLayout.Key))
				{
					parent_fkval = MatchRelation(primaryKey, primaryKeys, model, layoutKey);
				}
			}
			return parent_fkval;
		}

		internal ListViewChildLayoutModel FindLayout(string layout, IListViewModel rootLayout)
        {
            ListViewChildLayoutModel currentLayout = null;

			if (rootLayout != null && !string.IsNullOrEmpty(((IListViewChildLayoutModel)rootLayout).Key))
			{
				if (((IListViewChildLayoutModel)rootLayout).Key == layout)
				{
					return rootLayout as ListViewChildLayoutModel;
				}
				else
				{
					currentLayout = FindLayout(layout, rootLayout.ChildLayout);
				}
			}
            return currentLayout;
        }

		internal ListViewModel FindParentLayout(string layout, IListViewModel rootLayout)
		{
			ListViewChildLayoutModel currentLayout = null;

			if (rootLayout.ChildLayout != null && !string.IsNullOrEmpty(((IListViewChildLayoutModel)rootLayout.ChildLayout).Key))
			{
				if (((IListViewChildLayoutModel)rootLayout.ChildLayout).Key == layout)
				{
					return rootLayout as ListViewModel;
				}
				else
				{
					currentLayout = FindLayout(layout, rootLayout.ChildLayout);
				}
			}
			return currentLayout;
		}

        /// <summary>
        /// 
        /// </summary>
        /// <param name="queryable"></param>
        private void RenderFlatQueryable(IQueryable queryable)
        {
            if (this.GenerateCompactJSONResponse == true)
            {
                this.DataView = DataUtils.ArraysToJSON(this.ToArrays(queryable));
            }
            else
            {
                this.DataView = DataUtils.QueryableToJSON(queryable);
            }

            this.DataView.Data = new WrappedListViewResponse(this.DataView.Data, this);

            foreach (ListViewFeature feature in this.Features)
            {
                feature.HandleResponse(this.DataView);
            }
			((WrappedListViewResponse)this.DataView.Data).ProcessMetadata();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="queryable"></param>
        private void RenderHierarchicalQueryable(IQueryable queryable)
        {
            List<object> records = new List<object>();
            LargeJsonResult result = new LargeJsonResult();
            result.JsonRequestBehavior = JsonRequestBehavior.AllowGet;
            result.Data = records;
            this.DataView = result;
            //  this.DataView.Data = new WrappedListViewResponse(this.DataView.Data);
            WrappedListViewResponse response = new WrappedListViewResponse(records, this);
			response.ProcessMetadata();
            this.DataView.Data = response;

            foreach (ListViewFeature feature in this.Features)
            {
                feature.HandleResponse(response);
            }

            this.RenderHierarchicalQueryableRecursive(queryable, response, this);
        }

        private void RenderHierarchicalQueryableRecursive(IQueryable queryable, WrappedListViewResponse response, ListViewModel baseLayout)
        {
            Type t = baseLayout.ModelType;

            foreach (object record in queryable)
            {
                if (t == null)
                {
                    t = record.GetType();
                    this.ModelType = t;
                }
                Dictionary<string, object> d = new Dictionary<string, object>();
                // for each column on the root level, add the property value which corresponds to it 
				foreach (string key in baseLayout.Bindings.AllKeys)
                {
                    // d[c.Key] = this.GetValueFast(record, t, null, c.Key);
                    PropertyInfo pi = t.GetProperty(key);
                    d[key] = pi.GetValue(record, new object[] { });
                }
                // if there is load on demand enabled, do not process children ! 
				if (baseLayout.LoadChildrenOnDemand != null && !baseLayout.LoadChildrenOnDemand.Value)
                {
					if (baseLayout.ChildLayout != null && baseLayout.ChildLayout is IListViewChildLayoutModel && !string.IsNullOrEmpty(((IListViewChildLayoutModel)baseLayout.ChildLayout).Key))
					{
						string childKey = ((IListViewChildLayoutModel)baseLayout.ChildLayout).Key;
						List<object> children = new List<object>();
						// process child IEnumerable / IQueryable
						PropertyInfo childProp = t.GetProperty(childKey);
						IQueryable q = null;
						object qobj = childProp.GetValue(record, new object[] { });
						//object qobj = this.GetValueFast(record, t, null, cl.Key);
						if (qobj == null)
						{
							d[childKey] = new WrappedListViewResponse(children);
						}
						else if (qobj is IEnumerable)
						{
							q = ((IEnumerable)qobj).AsQueryable();
						}
						else if (qobj is IQueryable)
						{
							q = (IQueryable)qobj;
						}
						else
						{

							throw new Exception("The supplied DataSource for layout: " + childKey + " must be of type IEnumerable or IQueryable");
						}
						if (q != null)
						{
							NameValueCollection queryString = this.HtmlHelper != null ? this.HtmlHelper.ViewContext.HttpContext.Request.QueryString :
								HttpContext.Current.Request.QueryString;
							// apply IQueryable transformations (features)
							// now process the child layout
							WrappedListViewResponse childResponse = new WrappedListViewResponse(children, baseLayout.ChildLayout);
							childResponse.ProcessMetadata();
							foreach (ListViewFeature feature in baseLayout.ChildLayout.Features)
							{
								baseLayout.ChildLayout.DataSource = q;
								feature.TransformDataSource(queryString == null ? new NameValueCollection() : queryString, baseLayout.ChildLayout, out q);
								feature.HandleResponse(childResponse);
							}
							d[childKey] = childResponse;
							this.RenderHierarchicalQueryableRecursive(q, childResponse, baseLayout.ChildLayout as ListViewChildLayoutModel);
						}
					}
                }
                else
                {
					if (baseLayout.ChildLayout != null && baseLayout.ChildLayout is IListViewChildLayoutModel && !string.IsNullOrEmpty(((IListViewChildLayoutModel)baseLayout.ChildLayout).Key))
                    {
                        List<object> children = new List<object>();
						WrappedListViewResponse childResponse = new WrappedListViewResponse(children, baseLayout.ChildLayout);
						childResponse.ProcessMetadata();
						d[((IListViewChildLayoutModel)baseLayout.ChildLayout).Key] = childResponse;
                        // ((List<object>)response.Records).Add(d);
                    }
                }
                ((List<object>)response.Records).Add(d);
            }
        }

        private Func<object, object> getPropertyValue = null;
        private Dictionary<string, Func<object, object>> getPropertyValueDictionary = new Dictionary<string, Func<object, object>>();
        private string currentKey = null;

        private UnaryExpression GetConversion(Type type, Expression expression)
        {
            if (type.IsValueType && !(type.IsGenericType && (type.GetGenericTypeDefinition() == typeof(Nullable<>))))
            {
                return Expression.Convert(expression, type);
            }
            else
            {
                return Expression.TypeAs(expression, type);
            }
        }

        /// <summary>
        /// get value using cached compiled linq expressions
        /// </summary>
        /// <param name="record"></param>
        /// <param name="type"></param>
        /// <param name="piout"></param>
        /// <param name="propertyName"></param>
        /// <returns></returns>
        protected object GetValueFast(object record, Type type, PropertyInfo piout, string propertyName)
        {
            // object o = null;
            //getPropertyValue = null;
            string key = type.FullName + (propertyName == null ? piout.Name : propertyName);
            if (currentKey != key)
            {
                currentKey = key;
                if (!getPropertyValueDictionary.TryGetValue(currentKey, out getPropertyValue))
                {
                    PropertyInfo pi = null;
                    if (piout == null)
                    {
                        pi = type.GetProperty(propertyName);
                    }
                    else
                    {
                        pi = piout;
                    }
                    // use compiled expressions instead of traditional reflection
                    ParameterExpression param = Expression.Parameter(typeof(object), "obj");
                    UnaryExpression conversion = this.GetConversion(type, param);
                    UnaryExpression prop = Expression.TypeAs(Expression.Property(conversion, pi), typeof(object));
                    getPropertyValue = (Func<object, object>)Expression.Lambda(prop, param).Compile();

                    getPropertyValueDictionary.Add(currentKey, getPropertyValue);
                }
            }
            // if (getPropertyValue != null)
            //{
            return getPropertyValue(record);
            //}
            //return o;
        }
        /// <summary>
        /// internal data bind logic, which does everything but renders the response 
        /// </summary>
        internal void DataBindInternal()
        {
            if (this.DataSource == null)
            {
				if (this.Bindings != null && this.Bindings.CustomBindings != null)
				{
					foreach (ListViewCustomBinding c in this.Bindings.CustomBindings)
					{
						if (c.DataType == "date" && this.LocalSchemaTransform == null)
						{
							this.LocalSchemaTransform = true;
						}
					}
				}
                return;
            }

            // 1. see what's in the DataSource
            IQueryable queryable = this.DataSource as IQueryable;

            // 0. Apply Paging, Sorting and Filtering (the list view doesn't do that actually, the logic is delegated to the feature)
            // NameValueCollection queryString = HttpContext.Current.Request.QueryString;
            NameValueCollection queryString = this.HtmlHelper != null ? this.HtmlHelper.ViewContext.HttpContext.Request.QueryString :
                HttpContext.Current.Request.QueryString;

			if (this.Bindings == null || this.Bindings.IsEmpty)
			{
				this.GenerateBindings();
			}
            else
            {
                // A.T. iterate the cols, check if there is a Date column, and if so, and if LocalSchemaTransform is not explicitly defined
                // then set it to true, so that the Date values are rendered correctly
				if (this.Bindings.CustomBindings != null)
				{
					foreach (ListViewCustomBinding c in this.Bindings.CustomBindings)
					{
						if (c.DataType == "date" && this.LocalSchemaTransform == null)
						{
							this.LocalSchemaTransform = true;
						}
					}
				}
            }

            // we need to determine if there are columns bound to nullable fields (this is used for filtering)
            this.CheckNullables();

            // IMPORTANT: The order of features is exactly as they are defined in the list view definition !
            // so if filtering is added first, the list will be filtered
            // if paging is added first, it will be first paged, and then filtered. 
            foreach (ListViewFeature feature in this.Features)
            {
                feature.TransformDataSource(queryString == null ? new NameValueCollection() : queryString, this, out queryable);
                this.DataSource = queryable;
            }
        }

        #endregion //DataBind

		#region GenerateBindings
		/// <summary>
		/// Generate bindings when it is null
		/// </summary>
		private void GenerateBindings()
		{
			if (this.DataSource == null || (this.Bindings != null && !this.Bindings.IsEmpty))
			{
				return;
			}
			if (!(this.DataSource is IQueryable))
			{
				throw new Exception(SR.GetString("ListView_MustImplementIQueryable"));
			}

			IEnumerator enumerator = ((IQueryable)this.DataSource).Take(1).GetEnumerator();
			enumerator.MoveNext();
			object record = enumerator.Current;

			if (record == null)
			{
				return;
			}

			ListViewBindings bindings = new ListViewBindings();
			Type bindingsType = typeof(ListViewBindings);

			// add bindings
			PropertyInfo[] properties = record.GetType().GetProperties();
			foreach (PropertyInfo prop in properties)
			{
				// don't generate bindings for non-public properties or properties marked with [Display(AutoGenerateField = false)]
				if (!this.ShouldAutoGenerate(prop))
				{
					continue;
				}
				if ((prop.PropertyType.GetInterface(typeof(IEnumerable).Name) != null ||
					prop.PropertyType.GetInterface(typeof(IEnumerable<>).Name) != null
					//  prop.PropertyType.GetInterface(typeof(IQueryable).Name) != null  ||
					// prop.PropertyType.GetInterface(typeof(IQueryable<>).Name) != null 
					) && prop.PropertyType != typeof(string))
				{
					continue; // don't generate binding for collections
				}

				string binding = GuessBinding(record, prop);
				if (binding == "Custom" || bindingsType.GetProperty(binding + "Key").GetValue(bindings, null) != null)
				{
					ListViewCustomBinding custom = new ListViewCustomBinding(prop.Name, DataUtils.GetBindingType(prop.PropertyType));
					if (bindings.CustomBindings == null)
						bindings.CustomBindings = new List<ListViewCustomBinding>();
					bindings.CustomBindings.Add(custom);
					if (custom.DataType == "date" && this.LocalSchemaTransform == null)
					{
						this.LocalSchemaTransform = true;
					}
				}
				else
				{
					bindingsType.GetProperty(binding + "Key").SetValue(bindings, prop.Name, null);
				}
			}
			this.Bindings = bindings;
			this.DidGenerateColumns = true;
		}
		private string GuessBinding(object record, PropertyInfo property)
		{
			object val = property.GetValue(record, null);
			string prop = property.Name;
			if (prop == "Text")
			{
				return "Text";
			}
			else if (prop == "NavigateUrl")
			{
				return "NavigateUrl";
			}
			else if (prop == "ImageUrl")
			{
				return "ImageUrl";
			}
			else if (prop == "Count")
			{
				return "Count";
			}
			else if (prop == "Description")
			{
				return "Description";
			}
			else if (prop == "Header")
			{
				return "Header";
			}
			else if (prop == "Title")
			{
				return "Title";
			}
			else if (prop == "IsDivider")
			{
				return "IsDivider";
			}
			else if (prop == "PrimaryKey")
			{
				return "PrimaryKey";
			}
			else if (property.PropertyType == typeof(string) && val != null)
			{
				if (((string)val).Contains(".gif") || ((string)val).Contains(".png") || ((string)val).Contains(".jpg"))
				{
					return "ImageUrl";
				}
				else if (((string)val).StartsWith("http://") || ((string)val).Contains(".htm") || ((string)val).Contains(".aspx"))
				{
					return "NavigateUrl";
				}
				return "Text";
			}
			else if (DataUtils.GetBindingType(property.PropertyType) == "number")
			{
				return "Count";
			}
			else if (DataUtils.GetBindingType(property.PropertyType) == "bool")
			{
				return "IsDivider";
			}
			return "Custom";
		}
		#endregion //GenerateBindings

		#region ShouldAutoGenerate
		private bool ShouldAutoGenerate(PropertyInfo prop)
        {
            if (!(prop.CanRead && prop.GetGetMethod() != null && prop.GetGetMethod().IsPublic))
            {
                return false;
            }
            object[] attrs = prop.GetCustomAttributes(true);
            foreach (object attr in attrs)
            {
                DisplayAttribute dattr = attr as DisplayAttribute;
                if (dattr != null && dattr.GetAutoGenerateField() == false)
                {
                    return false;
                }
            }
            return true;
        }
        #endregion // ShouldAutoGenerate

        #region CheckNullables
        /// <summary>
        /// Checks for nullables
        /// </summary>
        private void CheckNullables()
        {
            if (this.DataSource == null)
            {
                return;
            }
            if (!(this.DataSource is IQueryable))
            {
				throw new Exception(SR.GetString("ListView_MustImplementIQueryable"));
            }

            IEnumerator enumerator = ((IQueryable)this.DataSource).Take(1).GetEnumerator();
            enumerator.MoveNext();
            object record = enumerator.Current;

            if (record == null)
            {
                return;
            }
            // add nullable binding keys
			PropertyInfo[] properties = record.GetType().GetProperties();
			foreach (PropertyInfo prop in properties)
			{
				string key = prop.Name;
				Type t = prop.PropertyType;

				foreach (string bindingKey in this.Bindings.AllKeys)
				{
					if (key == bindingKey)
					{
						if (t.IsGenericType && t.GetGenericTypeDefinition().Equals(typeof(Nullable<>)))
						{
							this.Bindings.NullableFields.Add(bindingKey, true);
						}
						break;
					}
				}
			}
        }
        #endregion // CheckNullables

        #region Generate Layouts
        /// <summary>
        /// This will generate child layout objects
        /// </summary>
        private void GenerateLayouts()
        {
            if (this.DataSource == null)
            {
                return;
            }
            if (!(this.DataSource is IQueryable))
            {
				throw new Exception(SR.GetString("ListView_MustImplementIQueryable"));
            }

            this.GenerateLayoutsRecursive(this.DataSource, this);

        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="ds"></param>
        /// <param name="parent"></param>
        private void GenerateLayoutsRecursive(object ds, ListViewModel parent)
        {
            //IEnumerator enumerator = ((IQueryable)ds).Take(1).GetEnumerator();
            //enumerator.MoveNext();
            //object record = enumerator.Current;
            Type currentType = parent.ModelType;
            if (ds == null)
            {
                return;
            }
			foreach (object record in (ds as IQueryable))
			{
				if (record == null)
				{
					continue;
				}

				if (currentType == null)
				{
					//currentType = record.GetType();
					parent.ModelType = record.GetType();
					currentType = parent.ModelType;
				}

				PropertyInfo[] properties = currentType.GetProperties();
				foreach (PropertyInfo prop in properties)
				{
					//A.T. 8 Sept. 2011 don't generate columns for non-public properties or properties marked with [Display(AutoGenerateField = false)]
					if (!this.ShouldAutoGenerate(prop))
					{
						continue;
					}

					string key = prop.Name;
					Type t = prop.PropertyType;

					// if a property type implements IEnumerable (IQueryable inherits from IEnumerable), then add a layout for it
					if ((t.GetInterface(typeof(IEnumerable).Name) != null ||
					   t.GetInterface(typeof(IEnumerable<>).Name) != null) && t.FullName != typeof(string).FullName)
					{
						ListViewChildLayoutModel model = new ListViewChildLayoutModel();
						model.Key = prop.Name;

						parent.ChildLayout = model;
						// check if the request has any features related to the current layout
						NameValueCollection req = HttpContext.Current.Request.QueryString;
						if (req["layout"] != null && req["layout"] == model.Key)
						{
							model.Features = ListViewDataSourceActionAttribute.InferFeatures(req);
						}
						var d = prop.GetValue(record, new object[] { });
						//object d = this.GetValueFast(record, recType, prop, null);
						if (!(d is IQueryable) && (d is IEnumerable))
						{
							d = ((IEnumerable)d).AsQueryable();
						}
						this.GenerateLayoutsRecursive(d, model);
					}
				}
				if (parent.ChildLayout != null)
				{
					break;
				}
			}
        }
        #endregion

        #region GenerateLayoutBindings
        private void GenerateLayoutBindingsRecursive(ListViewModel parent)
        {
            ListViewChildLayoutModel childLayout = parent.ChildLayout;
			if (childLayout != null && !string.IsNullOrEmpty(childLayout.Key))
			{
                // set the data source for the column layout (temporary)
                // data source is parent.DataSource, find the property that matches columnLayout.key and set its value to columnLayout.DataSource
                IQueryable q = parent.DataSource as IQueryable;
                if (q == null)
                {
                    return;
                }
                // do not proceed if Bindings are already made
                if (childLayout.Bindings.IsEmpty == false)
                {
                    return;
                }
                bool found = false;
              //  int i = 0;
               // int count = q.Count();
                // we need to continue until we find a child which contains record, otherwise we can't generate columns for it
                // well, if there are no children with records, when we can't do anything about it
                //Type currentType = null;
               
               // while (!found && i < count)
                foreach (object record in q)
                {
                    SortExpression expr = new SortExpression();
                    expr.Mode = SortMode.Ascending;
                    if (parent.Bindings.PrimaryKey != null)
                    {
                        expr.Key = parent.Bindings.PrimaryKey;
                    }
                    else if (parent.Bindings.IsEmpty)
                    {
                        throw new Exception(SR.GetString("ListView_NoParentBindings"));
                    }
                    List<SortExpression> exprs = new List<SortExpression>();
                    exprs.Add(expr);
                  //  IEnumerator enumerator = q.OrderBy(exprs).Skip(i).Take(1).GetEnumerator();
                   // enumerator.MoveNext();
                   // object record = enumerator.Current;

                    if (record == null)
                    {
                        return;
                    }
                    //cache type
                    Type recType = parent.ModelType;
                    if (recType == null)
                    {
                        recType = record.GetType();
                        parent.ModelType = recType;
                    }

                    PropertyInfo[] properties = recType.GetProperties();

                    foreach (PropertyInfo prop in properties)
                    {
                        string key = prop.Name;
                        if (key == childLayout.Key)
                        {
                            // we will break if all layouts down the hierarchy have their columns generated 
                            bool allChildrenGenerated = true;
                            this.AllChildrenGenerated(childLayout, ref allChildrenGenerated);

                            if (allChildrenGenerated)
                            {
                                found = true;
                            }
                            else
                            {
                                object ds = prop.GetValue(record, new object[] { });
                                if (!(ds is IQueryable) && (ds is IEnumerable))
                                {
                                    childLayout.DataSource = ((IEnumerable)ds).AsQueryable();
                                }
                                else
                                {
                                    childLayout.DataSource = ds;
                                }
                                // A.T. we need at least 1 record, in order to generate columns for it ! 
                                // therefore it's not enough to take just the first child list, since it may not contain any children at all 
                                // if (columnLayout.DataSource != null && columnLayout.DataSource is IQueryable && ((IQueryable)columnLayout.DataSource).Count() > 0)
                                // {
                                //  found = true;
                                // }
								if (!childLayout.DidGenerateColumns)
                                {
									childLayout.GenerateBindings();
                                }
                                this.GenerateLayoutBindingsRecursive(childLayout);
                            }
                            break;
                        }
                    }
                    if (found)
                    {
                        break;
                    }
                    //i++;
                }
            }
        }
        #endregion

        #region AllChildrenGenerated
        private void AllChildrenGenerated(ListViewModel model, ref bool allChildrenGenerated)
        {
            if (model.DidGenerateColumns == false && model.Bindings.IsEmpty == true)
            {
                allChildrenGenerated = false;
                return;
            }
            else
            {
               //allChildrenGenerated = true;
				if (model.ChildLayout != null && !string.IsNullOrEmpty(model.ChildLayout.Key))
					this.AllChildrenGenerated(model.ChildLayout, ref allChildrenGenerated);
            }
        }
        #endregion // AllChildrenGenerated

        #region GetDataSourceType
        private string GetDataSourceType(ClientDataSourceType type)
        {
            switch (type)
            {
                case ClientDataSourceType.Array:
                    return "array";
                case ClientDataSourceType.Function:
                    return "function";
                case ClientDataSourceType.HtmlTableDOM:
                    return "htmlTableDom";
                case ClientDataSourceType.HtmlTableId:
                    return "htmlTableId";
                case ClientDataSourceType.HtmlTableString:
                    return "htmlTableString";
                case ClientDataSourceType.JSON:
                    return "json";
                case ClientDataSourceType.NotSet:
                    return "unknown";
                case ClientDataSourceType.XML:
                    return "xml";
                default:
                    return "unknown";
            }
        }
        #endregion

        #region GetData
        /// <summary>
        /// first performs data binding and generates the JsonResult object 
        /// </summary>
        /// <returns></returns>
        public JsonResult GetData()
        {
            this.DataBind();
            return this.DataView;
        }

        /// <summary>
        /// get data for a specific path in the hierarchy
        /// </summary>
        /// <returns></returns>
        public JsonResult GetData(string path, string layout)
        {
            this.DataBind(path, layout);
            return this.DataView;
        }
        #endregion //GetData


        #region ToArrays
        /// <summary>
        /// converts an IQueryable to a list of object arrays, taking into account the defined columns
        /// </summary>
        /// <param name="queryable"></param>
        /// <returns></returns>
        internal virtual List<object[]> ToArrays(IQueryable queryable)
        {
            List<object[]> result = new List<object[]>();

            this.BindingsKeys = new List<string>();
            foreach (string key in this.Bindings.AllKeys)
            {
				this.BindingsKeys.Add(key);
            }
            Type recType = null;
            foreach (object record in queryable)
            {
				object[] r = new object[this.BindingsKeys.Count];
                if (recType == null)
                {
                    recType = record.GetType();
                }

                PropertyInfo[] properties = recType.GetProperties();
                int i = 0;
                foreach (PropertyInfo prop in properties)
                {
                    if (this.BindingsKeys.Contains(prop.Name))
                    {
                        r[i++] = prop.GetValue(record, null);
                        //r[i++] = this.GetValueFast(record, recType, prop, null);
                    }
                }
                result.Add(r);
            }
            return result;
        }
        #endregion //ToArrays

        #region CreateDataTable
        /// <summary>
        /// 
        /// </summary>
        /// <param name="queryable"></param>
        /// <returns></returns>
        private DataTable ToDataTable(IQueryable queryable)
        {
            DataTable dt = new DataTable();
            bool columnsInitialized = false;
            // generate schema
            // 1. generate DataTable columns
            foreach (string key in this.Bindings.AllKeys)
            {
                DataColumn dc = new DataColumn(key);
                dt.Columns.Add(dc);
            }
            // 2. fill in the records
            Type recType = null;
            foreach (object record in queryable)
            {
                if (recType == null)
                {
                    recType = record.GetType();
                }
                // Support for DataRow
                // Support for DBDataRecord
                // support for generic object
                PropertyInfo[] properties = recType.GetProperties();
                if (!columnsInitialized)
                {
                    foreach (PropertyInfo prop in properties)
                    {
                        if (this.BindingsKeys.Contains(prop.Name))
                        {
                            // set type
                            dt.Columns[prop.Name].DataType = prop.PropertyType;
                        }
                    }
                    columnsInitialized = true;
                }
                DataRow row = dt.NewRow();
                foreach (PropertyInfo prop in properties)
                {
					if (this.BindingsKeys.Contains(prop.Name))
                    {
                        row[prop.Name] = prop.GetValue(record, null);
                        // row[prop.Name] = this.GetValueFast(record, recType, prop, null);
                    }

                }
                dt.Rows.Add(row);
            }
            return dt;
        }

        #endregion //CreateDataTable

		#region String to HeadingMode
		private HeadingMode StringToHeadingMode(string val)
		{
			if (val.ToLower() == "none" || val.Length > 1)
				return HeadingMode.None;
			return (HeadingMode)Enum.Parse(typeof(HeadingMode), val);
		}
		private string HeadingModeToString(HeadingMode val)
		{
			if (val == HeadingMode.None)
				return "none";
			return val.ToString();
		}
		#endregion

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find igListView widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='iglistview')";
				return _selector;
			}
			set
			{
				_selector = value;
			}
		}

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "ListView"; } }

		//protected virtual bool TopLevel { get { return true; } }
		#endregion
	}
    #endregion //ListViewModel
}