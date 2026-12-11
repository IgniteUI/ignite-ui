using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model for the strings used for button titles.
    /// Note: Locale properties take priority over those defined in $.ig.Editor.locale in localization script files.
    /// </summary>
    public class EditorLocaleOptions : ModelBase
    {
        #region Props
        /// <summary>
        /// Title for the upper spinner button incrementing the value.
        /// </summary>
        public string SpinUpperTitle
        {
            get { return GetString("spinUpperTitle"); }
            set { SetString("spinUpperTitle", value); }
        }
        /// <summary>
        /// Title for the lower spinner button decrementing the value.
        /// </summary>
        public string SpinLowerTitle
        {
            get { return GetString("spinLowerTitle"); }
            set { SetString("spinLowerTitle", value); }
        }
        /// <summary>
        /// Title for the dropdown button to show the values list.
        /// </summary>
        public string ButtonTitle
        {
            get { return GetString("buttonTitle"); }
            set { SetString("buttonTitle", value); }
        }
        /// <summary>
        /// Title for the clear button.
        /// </summary>
        public string ClearTitle
        {
            get { return GetString("clearTitle"); }
            set { SetString("clearTitle", value); }
        }
        /// <summary>
        /// Title for the dropdown button to show the datepicker calendar.
        /// </summary>
        public string DatePickerButtonTitle
        {
            get { return GetString("datePickerButtonTitle"); }
            set { SetString("datePickerButtonTitle", value); }
        }
        #endregion
    }
}