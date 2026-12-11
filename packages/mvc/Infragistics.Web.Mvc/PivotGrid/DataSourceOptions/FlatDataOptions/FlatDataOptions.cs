using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Collections;
using System.Web.Script.Serialization;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for FlatDataSource.
    /// </summary>
    public class FlatDataOptions : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public FlatDataOptions()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Gets or sets the data source object.
        /// </summary>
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
        /// Gets or sets the data view.
        /// </summary>
        public LargeJsonResult DataView { get; set; }

        /// <summary>
        /// Gets or sets the data source metadata.
        /// </summary>
        public FlatDataSourceMetadata Metadata
        {
            get { return GetModel<FlatDataSourceMetadata>("metadata"); }
            set { SetModel("metadata", value); }
        }
        #endregion //Public Properties

        /// <summary>
        /// Handles the flat data source databinding.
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
                throw new Exception("The supplied DataSource must be of type IEnumerable or IQueryable");

            object ds;

            if (this.DataView == null)
            {
                this.DataView = new LargeJsonResult();
                this.DataView.Data = queryableDS;
                ds = queryableDS;
            }
            else
                ds = this.DataView.Data;

            if (ds != null)
            {
                JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
                this.SetJSLiteral("dataSource", serializer.Serialize(ds));
            }
            else
                this.SetJSLiteral("dataSource", "null");
        }
    }
}