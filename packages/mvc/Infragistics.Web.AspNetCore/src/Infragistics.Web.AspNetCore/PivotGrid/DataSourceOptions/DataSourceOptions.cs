using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for OLAP data source.
    /// </summary>
    public class DataSourceOptions : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public DataSourceOptions()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Gets or sets a list of hierarchy names separated by comma that will be used as filters of the data source.
        /// </summary>
        public string Filters
        {
            get { return GetString("filters"); }
            set { SetString("filters", value); }
        }

        /// <summary>
        /// Gets or sets a list of hierarchy names separated by comma that will be used as rows of the data source.
        /// </summary>
        public string Rows
        {
            get { return GetString("rows"); }
            set { SetString("rows", value); }
        }

        /// <summary>
        /// Gets or sets a list of hierarchy names separated by comma that will be used as columns of the data source.
        /// </summary>
        public string Columns
        {
            get { return GetString("columns"); }
            set { SetString("columns", value); }
        }

        /// <summary>
        /// Gets or sets a list of measure names separated by comma that will be used as measures of the data source.
        /// </summary>
        public string Measures
        {
            get { return GetString("measures"); }
            set { SetString("measures", value); }
        }

        /// <summary>
        /// Gets or sets the settings for creating an instance of $.ig.OlapXmlaDataSource.
        /// </summary>
        [HtmlAttributeNotBound]
        public XmlaOptions XmlaOptions
        {
            get { return GetModel<XmlaOptions>("xmlaOptions"); }
            set { SetModel("xmlaOptions", value); }
        }

        /// <summary>
        /// Gets or sets the settings for creating an instance of $.ig.OlapFlatDataSource.
        /// </summary>
        [HtmlAttributeNotBound]
        public FlatDataOptions FlatDataOptions
        {
            get { return GetModel<FlatDataOptions>("flatDataOptions"); }
            set { SetModel("flatDataOptions", value); }
        }
        #endregion //Public Properties
    }
}