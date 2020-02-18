using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{    
    /// <summary>
     /// Model for the strings used for combo button titles and placeholders.
     /// Note: Locale properties take priority over those defined in $.ig.Combo.locale in localization script files.
     /// </summary>
    public class ComboLocaleOptions: ModelBase
    {
        #region Props
        /// <summary>
        /// Title for html element which represent the clear button.
        /// </summary>
        public string ClearButtonTitle
        {
            get { return GetString("clearButtonTitle"); }
            set { SetString("clearButtonTitle", value); }
        }
        /// <summary>
        /// Title for html element which represent the drop-down button.
        /// </summary>
        public string DropDownButtonTitle
        {
            get { return GetString("dropDownButtonTitle"); }
            set { SetString("dropDownButtonTitle", value); }
        }
        /// <summary>
        /// Text of list item for condition when filteringType option is enabled and no match was found.
        /// </summary>
        public string NoMatchFoundText
        {
            get { return GetString("noMatchFoundText"); }
            set { SetString("noMatchFoundText", value); }
        }
        /// <summary>
        /// Text that is displayed when input field is empty.
        /// </summary>
        public string PlaceHolder
        {
            get { return GetString("placeHolder"); }
            set { SetString("placeHolder", value); }
        }
        #endregion
    }
}