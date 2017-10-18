using System;
using System.Collections.Generic;
using System.Linq;

using System.Collections;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Newtonsoft.Json;

using Constants = Infragistics.Web.Mvc.TagHelpers.PivotGrid.Constants.FlatDataOptionsTagHelper;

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
        [HtmlAttributeName(Constants.DataSource)]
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
        [HtmlAttributeName(Constants.DataSourceUrl)]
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
        [HtmlAttributeName(Constants.DataSourceType)]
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
        /// Gets or sets the Type of the response data.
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
        [HtmlAttributeNotBound]
        public LargeJsonResult DataView { get; set; }

        /// <summary>
        /// Gets or sets the data source metadata.
        /// </summary>
        [HtmlAttributeNotBound]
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
                throw new Exception("The supplied DataSource must be of Type IEnumerable or IQueryable");

            object ds;

            if (this.DataView == null)
            {
                this.DataView = new LargeJsonResult(queryableDS);
                ds = queryableDS;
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
    }
}