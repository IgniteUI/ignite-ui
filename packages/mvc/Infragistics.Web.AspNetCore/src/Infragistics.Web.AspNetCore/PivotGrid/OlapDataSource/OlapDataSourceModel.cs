#region using
using System;
using Microsoft.AspNetCore.Mvc;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing options available for the OlapDataSourceWidget.
    /// </summary>
    public class OlapDataSourceModel : ModelBase
    {
        #region Constructor
        /// <summary>
        /// Create OlapDataSourceWidgetModel
        /// </summary>
        public OlapDataSourceModel()
        {
        }

        public OlapDataSourceModel(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
        }
        #endregion // Constructor

        #region Public Properties
        /// <summary>
        /// Sets the ID of the OlapDataSourceWidget.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Gets or sets the data source options used to create an instance of $.ig.OlapXmlaDataSource or $.ig.OlapFlatDataSource.
        /// </summary>
        [HtmlAttributeNotBound]
        public DataSourceOptions DataSourceOptions
        {
            get { return GetModel<DataSourceOptions>("dataSourceOptions"); }
            set { SetModel("dataSourceOptions", value); }
        }
        #endregion // Public Properties
    }
}