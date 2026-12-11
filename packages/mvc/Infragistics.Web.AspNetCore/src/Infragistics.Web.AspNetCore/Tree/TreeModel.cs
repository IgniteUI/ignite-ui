using System;
using System.Collections.Generic;
using System.Linq;

using System.Reflection;
using System.Collections;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Newtonsoft.Json;
using Microsoft.AspNetCore.Mvc.Rendering;
using Infragistics.Web.Mvc.Framework;

using Constants = Infragistics.Web.Mvc.TagHelpers.Tree.Constants.TreeTagHelper;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the igTree widget
    /// </summary>
    public class TreeModel : LocalizationBaseModel
    {
        #region Contructors

        /// <summary>
        /// Initializes a new instance of the igTree Model class.
        /// </summary>
        public TreeModel()
        {

        }

        public TreeModel(IHtmlHelper htmlHelper)
            : base(htmlHelper)
        {
        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the ID of the igTree container.
        /// </summary>
        /// <value>The ID.</value>
        public string ID { get; set; }

        /// <summary>
        /// Sets custom attributes of the container on which the Tree widget will be instantiated.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Gets or sets the width of the igTree container.
        /// </summary>
        /// <value>The width.</value>
        public string Width
        {
            get
            {
                return GetString("width");
            }
            set
            {
                SetString("width", value);
            }
        }

        /// <summary>
        /// Gets or sets the height of the igTree container.
        /// </summary>
        /// <value>The height.</value>
        public string Height
        {
            get
            {
                return GetString("height");
            }
            set
            {
                SetString("height", value);
            }
        }

        /// <summary>
        /// Gets or sets the checkbox mode for the igTree.
        /// </summary>
        /// <value>The checkbox mode [off/biState/triState].</value>
        public CheckboxMode? CheckboxMode
        {
            get
            {
                return GetStringEnum<CheckboxMode>("checkboxMode");
            }
            set
            {
                SetStringEnum("checkboxMode", value);
            }
        }

        /// <summary>
        /// Gets or sets the single branch expand for the igTree.
        /// </summary>
        /// <value>The single branch expand.</value>
        public bool? SingleBranchExpand
        {
            get
            {
                return GetBool("singleBranchExpand");
            }
            set
            {
                SetBool("singleBranchExpand", value);
            }
        }

        /// <summary>
        /// Gets or sets the animation delay for the expand/collapse behavior.
        /// </summary>
        /// <value>The animation delay in miliseconds.</value>
        public int? AnimationDuration
        {
            get
            {
                return GetInt("animationDuration");
            }
            set
            {
                SetValue("animationDuration", value);
            }
        }

        /// <summary>
        /// Gets or sets the image URL for images with children.
        /// </summary>
        /// <value>The parent node image URL.</value>
        public string ParentNodeImageUrl
        {
            get
            {
                return GetString("parentNodeImageUrl");
            }
            set
            {
                SetString("parentNodeImageUrl", value);
            }
        }

        /// <summary>
        /// Gets or sets the parent node image class.
        /// </summary>
        /// <value>The parent node image class.</value>
        public string ParentNodeImageClass
        {
            get
            {
                return GetString("parentNodeImageClass");
            }
            set
            {
                SetString("parentNodeImageClass", value);
            }
        }

        /// <summary>
        /// Gets or sets the parent node image tooltip.
        /// </summary>
        /// <value>The parent node image tooltip.</value>
        public string ParentNodeImageTooltip
        {
            get
            {
                return GetString("parentNodeImageTooltip");
            }
            set
            {
                SetString("parentNodeImageTooltip", value);
            }
        }

        /// <summary>
        /// Gets or sets the  image URL for leaf level nodes.
        /// </summary>
        /// <value>The leaf node image URL.</value>
        public string LeafNodeImageUrl
        {
            get
            {
                return GetString("leafNodeImageUrl");
            }
            set
            {
                SetString("leafNodeImageUrl", value);
            }
        }

        /// <summary>
        /// Gets or sets the leaf node image class.
        /// </summary>
        /// <value>The leaf node image class.</value>
        public string LeafNodeImageClass
        {
            get
            {
                return GetString("leafNodeImageClass");
            }
            set
            {
                SetString("leafNodeImageClass", value);
            }
        }

        /// <summary>
        /// Gets or sets the leaf node image tooltip.
        /// </summary>
        /// <value>The leaf node image tooltip.</value>
        public string LeafNodeImageTooltip
        {
            get
            {
                return GetString("leafNodeImageTooltip");
            }
            set
            {
                SetString("leafNodeImageTooltip", value);
            }
        }

        /// <summary>
        /// Gets or sets whether hover style would be applied to nodes in the igTree.
        /// </summary>
        /// <value>
        /// The hot tracking.
        /// </value>
        public bool? HotTracking
        {
            get
            {
                return GetBool("hotTracking");
            }
            set
            {
                SetBool("hotTracking", value);
            }
        }

        /// <summary>
        /// Gets or sets the data source object.
        /// </summary>
        /// <value>The data source object.</value>
        [HtmlAttributeName(Constants.DataSourceAttributeName)]
        public object DataSource
        {
            get
            {
                return GetValue<object>("dataSource");
            }
            set
            {
                SetValue("dataSource", value);
            }
        }

        /// <summary>
        /// Gets or sets the data source URL.
        /// </summary>
        /// <value>The data source URL.</value>
        [HtmlAttributeName(Constants.DataSourceUrlAttributeName)]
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
        /// Gets or sets the Type of the data source.
        /// </summary>
        /// <value>The Type of the data source.</value>
        [HtmlAttributeName(Constants.DataSourceTypeAttributeName)]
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
        /// Gets or sets the response data key.
        /// </summary>
        /// <value>The response data key.</value>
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
        /// Gets or sets the Type of the response data.
        /// </summary>
        /// <value>The Type of the response data.</value>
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
        /// Gets or sets the path separator character.
        /// </summary>
        /// <value>The path separator character.</value>
        public char? PathSeparator
        {
            get
            {
                return GetChar("pathSeparator");
            }
            set
            {
                SetChar("pathSeparator", value);
            }
        }

        /// <summary>
        /// Gets or sets the load on demand.
        /// </summary>
        /// <value>The load on demand.</value>
        public bool? LoadOnDemand
        {
            get
            {
                return GetBool("loadOnDemand");
            }
            set
            {
                SetBool("loadOnDemand", value);
            }
        }

        /// <summary>
        /// Gets or sets the initial expand depth.
        /// </summary>
        /// <value>The initial expand depth.</value>
        public int? InitialExpandDepth
        {
            get
            {
                return GetInt("initialExpandDepth");
            }
            set
            {
                SetInt("initialExpandDepth", value);
            }
        }

        /// <summary>
        /// Gets or sets the data binding properties.
        /// </summary>
        /// <value>The data binding properties.</value>
        public TreeBindings Bindings
        {
            get
            {
                return GetModel<TreeBindings>("bindings");
            }
            set
            {
                SetModel("bindings", value);
            }
        }

        /// <summary>
        /// Gets or sets the default node anchor target.
        /// </summary>
        /// <value>
        /// The default node anchor target.
        /// </value>
        public string DefaultNodeTarget
        {
            get
            {
                return GetString("defaultNodeTarget");
            }
            set
            {
                SetString("defaultNodeTarget", value);
            }
        }

        /// <summary>
        /// Gets or sets the drag and drop option.
        /// </summary>
        /// <value>
        /// The drag and drop option.
        /// </value>
        public bool? DragAndDrop
        {
            get
            {
                return GetBool("dragAndDrop");
            }
            set
            {
                SetBool("dragAndDrop", value);
            }
        }

        /// <summary>
        /// Gets or sets the update URL.
        /// </summary>
        /// <value>
        /// The update URL.
        /// </value>
        public string UpdateUrl
        {
            get
            {
                return GetString("updateUrl");
            }
            set
            {
                SetString("updateUrl", value);
            }
        }

        /// <summary>
        /// Gets or sets the drag and drop settings.
        /// </summary>
        /// <value>
        /// The drag and drop settings.
        /// </value>
        [HtmlAttributeNotBound]
        public TreeDragAndDropSettings DragAndDropSettings
        {
            get
            {
                return GetModel<TreeDragAndDropSettings>("dragAndDropSettings");
            }
            set
            {
                SetModel<TreeDragAndDropSettings>("dragAndDropSettings", value);
            }
        }

        /// <summary>
        /// Gets or sets the data view.
        /// </summary>
        /// <value>The data view.</value>
        [HtmlAttributeNotBound]
        public LargeJsonResult DataView { get; set; }

        #endregion

        #region Public Methods

        /// <summary>
        /// Handles the igTree databinding.
        /// </summary>
        public void DataBind()
        {
            IQueryable queryableDS;
            if (this.DataSource is IQueryable)
                queryableDS = this.DataSource as IQueryable;
            else if (this.DataSource is IEnumerable)
                queryableDS = ((IEnumerable)this.DataSource).AsQueryable();
            else if (this.DataSource == null)
                return;
            else
                throw new Exception("The supplied DataSource must be of Type IEnumerable or IQueryable");

            object ds;

            List<object> trimmedData = TransformData(queryableDS, this.Bindings, 0);

            if (this.DataView == null)
            {
                this.DataView = new LargeJsonResult(trimmedData);
                ds = trimmedData;
            }
            else
                ds = this.DataView.Value;

            if (ds != null)
            {
                this.SetJSLiteral("dataSource", JsonConvert.SerializeObject(ds));
            }
            else
                this.SetJSLiteral("dataSource", "null");
        }

        /// <summary>
        /// Handles the tree databinding whenever load on demand is enabled and data is requested.
        /// </summary>
        /// <param name="path">The path.</param>
        public void DataBind(string path)
        {
            string searchField = null;
            if (path != null)
            {
                string[] entities = path.Split('/');
                KeyValuePair<string, string> keyValues = new KeyValuePair<string, string>();
                string[] keyVal = entities[0].Split(':');
                string searchKey = searchField = entities[1].TrimStart('@');
                keyValues = new KeyValuePair<string, string>(keyVal[0], keyVal[1]);
                IQueryable queryable = this.DataSource as IQueryable;
                // K.D. July 8th, 2014 Bug #173572 There is a Type mismatch in the Where clause.
                object[] parameter = new object[1] { keyValues.Value };
                foreach (object item in queryable)
                {
                    Type Type = item.GetType();
                    PropertyInfo pi = Type.GetProperty(keyValues.Key);
                    if (pi != null)
                    {
                        try
                        {
                            object value = pi.GetValue(item, new object[] { });
                            Type pType = value.GetType();
                            parameter[0] = Convert.ChangeType(parameter[0], pType);
                        }
                        catch (Exception)
                        {
                            break;
                        }
                    }
                    break;
                }
                queryable = queryable.Where(keyValues.Key + "=@0", parameter).Select(searchKey, new object[0]);
                // K.D. September 21st, 2011 Bug #88406 Items need to be extracted from the query in the general case
                List<object> q = new List<object>();
                foreach (object entity in queryable)
                {
                    foreach (object field in entity as IEnumerable)
                    {
                        if (field != null)
                        {
                            q.Add(field);
                        }
                    }
                }
                this.DataSource = q != null ? ((IEnumerable)q).AsQueryable() : queryable;
            }

            if (this.DataView == null)
            {
                this.DataView = new LargeJsonResult(null);
                object q = this.DataSource;
                IQueryable queryableDS;
                if (q is IEnumerable)
                {
                    queryableDS = ((IEnumerable)q).AsQueryable();
                }
                else if (q is IQueryable)
                {
                    queryableDS = q as IQueryable;
                }
                else
                {
                    throw new Exception("The supplied DataSource for key: " + searchField + " must be of Type IEnumerable or IQueryable");
                }
                List<object> trimmedData = TransformData(queryableDS, this.Bindings, 0);
                this.DataView.Value = trimmedData;
            }
        }

        /// <summary>
        /// Handles the databinding for load on demand scenarios.
        /// </summary>
        /// <param name="path">The path.</param>
        /// <param name="binding">The binding.</param>
        /// <returns></returns>
        public JsonResult GetData(string path, string binding)
        {
            this.PopulateBinding(binding);
            this.LoadOnDemand = true;
            this.DataBind(path);
            return this.DataView;
        }

        #endregion

        #region Private Methods

        private List<object> TransformData(IQueryable queryable, TreeBindings binding, int depth)
        {
            List<string> keys = new List<string>();

            if (binding.TextKey != null)
                keys.Add(binding.TextKey);
            if (binding.ValueKey != null)
                keys.Add(binding.ValueKey);
            if (binding.CheckedKey != null)
                keys.Add(binding.CheckedKey);
            if (binding.ExpandedKey != null)
                keys.Add(binding.ExpandedKey);
            if (binding.ImageUrlKey != null)
                keys.Add(binding.ImageUrlKey);
            if (binding.NavigateUrlKey != null)
                keys.Add(binding.NavigateUrlKey);
            if (binding.PrimaryKey != null)
                keys.Add(binding.PrimaryKey);
            if (binding.ChildDataProperty != null)
                keys.Add(binding.ChildDataProperty);

            // I.G. Jun 23rd, 2017 Bug #238881 Data binding does not work when using model of type interface.
            // Passing the current type as it can change
            Type elementType = queryable.ElementType;
            List<object> result = new List<object>();

            foreach (object record in queryable)
            {
                Dictionary<string, object> d = new Dictionary<string, object>();
                // The records of a load on demand request (DataBind(path)) come in a List<object>, whose element type
                // has none of their properties: then each record's own type, as in MVC 5.
                Type t = (elementType == typeof(object) && record != null) ? record.GetType() : elementType;
                // for each column on the root level, add the property value which corresponds to it 
                foreach (string key in keys)
                {
                    if (key == binding.ChildDataProperty)
                    {
                        PropertyInfo pi = t.GetProperty(key);
                        // K.D. December 15th, 2011 Have to check the property info against null
                        if (pi != null)
                        {
                            IQueryable q;
                            object qobj = pi.GetValue(record, new object[] { });
                            if (qobj != null)
                            {
                                if (qobj is IEnumerable)
                                {
                                    q = ((IEnumerable)qobj).AsQueryable();
                                }
                                else if (qobj is IQueryable)
                                {
                                    q = (IQueryable)qobj;
                                }
                                else
                                {
                                    throw new Exception("The supplied DataSource for key: " + key + " must be of Type IEnumerable or IQueryable");
                                }
                                if (this.LoadOnDemand == null || !this.LoadOnDemand.Value)
                                {
                                    // K.D. September 20th, 2011 Bug # Bindings are never null as GetModel initializes an instance of the model
                                    // if the value returned is null. Thus checking against having a TextKey as this is necessary to display
                                    // any data.
                                    d[key] = TransformData(q, binding.Bindings.TextKey != null ? binding.Bindings : binding, depth + 1);
                                }
                                else
                                {
                                    d[key] = new object { };
                                }
                            }
                        }
                    }
                    else
                    {
                        PropertyInfo pi = t.GetProperty(key);
                        // K.D. November 10th, 2011 Bug #95806 Need to check whether the property info is null
                        if (pi != null)
                        {
                            d[key] = pi.GetValue(record, new object[] { });
                        }
                    }
                }
                result.Add(d);
            }
            return result;
        }

        private void PopulateBinding(string binding)
        {
            this.Bindings = new TreeBindings();
            string[] bindings = binding.Split(',');
            foreach (string item in bindings)
            {
                string[] pair = item.Split(':');
                switch (pair[0])
                {
                    case "textKey":
                        this.Bindings.TextKey = pair[1];
                        break;
                    case "valueKey":
                        this.Bindings.ValueKey = pair[1];
                        break;
                    case "checkedKey":
                        this.Bindings.CheckedKey = pair[1];
                        break;
                    case "expandedKey":
                        this.Bindings.ExpandedKey = pair[1];
                        break;
                    case "imageUrlKey":
                        this.Bindings.ImageUrlKey = pair[1];
                        break;
                    case "navigateUrlKey":
                        this.Bindings.NavigateUrlKey = pair[1];
                        break;
                    case "primaryKey":
                        this.Bindings.PrimaryKey = pair[1];
                        break;
                    case "childDataProperty":
                        this.Bindings.ChildDataProperty = pair[1];
                        break;
                    default:
                        break;
                }
            }
        }

        #endregion
    }
}