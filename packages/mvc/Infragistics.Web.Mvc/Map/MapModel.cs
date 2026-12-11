using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using System.Reflection;
using System.Collections;
using System.Web.Mvc;
using System.Text;
using System.Data.Linq;
using System.ComponentModel;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the igMap widget
    /// </summary>
    public partial class MapModel : SeriesViewerModel
    {
        #region Members
        private object _dataSource;
        #endregion

        #region Contructors

        /// <summary>
        /// Initializes a new instance of the igMap Model class.
        /// </summary>
        public MapModel()
        {

        }

        #endregion

        #region Properties

		#if !MOBILE
        /// <summary>
        /// Gets or sets the ID of the igMap container.
        /// </summary>
        /// <value>The ID.</value>
        public string ID
        {
            get;
            set;
        }
		#endif

        
        /// <summary>
        /// when local schema transforming is turned off, all of the data provided is sent to the client. 
        /// When it is turned on, only the fields provided in MemberPath options are sent to the client.
        /// </summary>
        [DefaultValue(false)]
        public bool LocalSchemaTransform { get; set; }
        /// <summary>
        /// Gets or sets the width of the igMap container.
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
        /// Gets or sets the height of the igMap container.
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
        /// Gets or sets the data source object.
        /// </summary>
        /// <value>The data source object.</value>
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
        /// Gets or sets the type of the data source.
        /// </summary>
        /// <value>The type of the data source.</value>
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
        /// Gets or sets the type of the response data.
        /// </summary>
        /// <value>The type of the response data.</value>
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
        /// the map series
        /// </summary>
        public List<SeriesModel> Series
        {
            get { return GetIEnumerable<List<SeriesModel>>("series"); }
            set { SetIEnumerable("series", value); }
        }


        /// <summary>
        /// Gets or sets the cross hair point (in world coordinates)
        /// </summary>
        public PointModel CrosshairPoint
        {
            get { return GetValue<PointModel>("crosshairPoint"); }
            set { SetValue<PointModel>("crosshairPoint", value); }
        }

        /// <summary>
        /// the map background
        /// </summary>
        public BackgroundContentModel BackgroundContent
        {
            get { return GetValue<BackgroundContentModel>("backgroundContent"); }
            set { SetValue("backgroundContent", value); }
        }

        /// <summary>
        /// The background image uri use in the overview detail pane.
        /// </summary>
        public new string OverviewPlusDetailPaneBackgroundImageUri
        {                           
            get { return GetString("overviewPlusDetailPaneBackgroundImageUri"); }
            set { SetString("overviewPlusDetailPaneBackgroundImageUri", value); }
        }

        /// <summary>
        /// Sets custom attributes of the div on which the map widget will be created.
        /// </summary>
        public IDictionary<string, object> HtmlAttributes { get; set; }

#if MOBILE
		/// <summary>
		/// Gets or sets the theme to use for the chart
		/// </summary>
		public string Theme
		{
			get { return GetString("theme"); }
			set { SetString("theme", value); }
		}
#endif

        #endregion

        /// <summary>
        /// the DataView property contains the filtered and transformed data records after data binding and all feature transformations
        /// have been applied
        /// </summary>
        public LargeJsonResult DataView { get; set; }

        /// <summary>
        /// 
        /// </summary>
        public void DataBind() 
        {
            if (this.DataSource != null)
            {
                if (this.LocalSchemaTransform)
                {
                    if (this.DataView == null)
                    {
                        //remove unused fields
                        this.DataView = TransformData(GetDataMemberPaths(), (IQueryable)this.DataSource);
                    }
                     this._dataSource = this.DataView.Data;
                }
                else
                {
                    
                   this._dataSource = this.DataSource;
                }
            }

            if (this.Series.Count > 0)
            {
                foreach (SeriesModel series in this.Series)
                {
                    series.DataBind();
                }
            }
            
        }

        private void SerializeDataSources()
        {
            if (this._dataSource != null)
            {
                JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
                this.SetJSLiteral("dataSource", serializer.Serialize(this._dataSource));
            }
        }
        /// <summary>
        /// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
        /// </summary>
        /// <param name="store"></param>
        /// <returns></returns>
        protected override string JsonFromModelStore(IDictionary<string, object> store)
        {
            this.SerializeDataSources();
            return base.JsonFromModelStore(store);
        }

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
        /// Gets the series data member paths.
        /// </summary>
        /// <returns>List of data memeber paths</returns>
        /// <remarks></remarks>
        private List<string> GetDataMemberPaths()
        {
            List<string> memberPaths = new List<string>();

            foreach (object s in this.Series)
            {
               List<PropertyInfo> props = s.GetType().GetProperties().Where(p => p.Name.Contains("MemberPath")).ToList();
               foreach (PropertyInfo p in props)
               {
                   string value = null;
                   object val = p.GetValue(s, null);
                   if (val != null)
                   {
                       value = val.ToString();
                   }
                   if (!string.IsNullOrEmpty(value))
                   {
                       memberPaths.Add(value);
                   } 

               }
            }

            return memberPaths;
        }
    }
}