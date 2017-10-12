using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    #region ColumnWidths
    /// <summary>
    /// Class defining column widths per column Type
    /// </summary>
    public class ColumnWidths : ModelBase
    {
        #region Public Properties
        /// <summary>
        /// minimal width in pixels string columns can take before forcing vertical rendering
        /// </summary>
        public int? StringType
        {
            get { return GetInt("string"); }
            set { SetInt("string", value); }
        }
        /// <summary>
        /// minimal width in pixels number columns can take before forcing vertical rendering
        /// </summary>
        public int? NumberType
        {
            get { return GetInt("number"); }
            set { SetInt("number", value); }
        }
        /// <summary>
        /// minimal width in pixels date columns can take before forcing vertical rendering
        /// </summary>
        public int? DateType
        {
            get { return GetInt("date"); }
            set { SetInt("date", value); }
        }
        /// <summary>
        /// minimal width in pixels object columns can take before forcing vertical rendering
        /// </summary>
        public int? ObjectType
        {
            get { return GetInt("object"); }
            set { SetInt("object", value); }
        }
        /// <summary>
        /// minimal width in pixels bool columns can take before forcing vertical rendering
        /// </summary>
        public int? BoolType
        {
            get { return GetInt("bool"); }
            set { SetInt("bool", value); }
        }
        #endregion //Public Properties
    }
    #endregion //ColumnWidths
}
