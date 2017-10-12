#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Initial selected items settings
    /// </summary>
    public class ComboInitialSelectedItemsSettings : ModelBase
    {
        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public ComboInitialSelectedItemsSettings()
        {
        }

        /// <summary>
        /// ComboInitialSelectedItemsSettings constructor
        /// </summary>
        /// <param name="index">Index of item in list</param>
        public ComboInitialSelectedItemsSettings(int index)
        {
            this.Index = index;
        }

        /// <summary>
        /// ComboInitialSelectedItemsSettings constructor
        /// </summary>
        /// <param name="value">Value of item in list</param>
        public ComboInitialSelectedItemsSettings(object value)
        {
            this.Value = value;
        }
        #endregion

        #region Properties
        /// <summary>
        /// Index of item in list. 
        /// Value should be larger than -1 and less than number of items in list (rows in  dataSource)
        /// optional="true"
        /// </summary>
        public int? Index
        {
            get { return GetInt("index"); }
            set { SetInt("index", value); }
        }

        /// <summary>
        /// Value matching the valueKey property of the item
        /// optional="true"
        /// </summary>
        public object Value
        {
            get { return GetValue<object>("value"); }
            set { SetValue<object>("value", value); }
        }
        #endregion        
    }
}