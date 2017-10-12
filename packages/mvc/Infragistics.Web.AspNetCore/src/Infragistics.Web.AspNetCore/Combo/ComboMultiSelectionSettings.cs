#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Multi selection action and options.
    /// </summary>
    public class ComboMultiSelectionSettings : ModelBase
    {
        #region Members
        internal const string ITEM_SEPARATOR = ", ";
        #endregion

        #region Props
        /// <summary>
        /// Enable multi selection
        /// </summary>
        public bool? Enabled
        {
            get { return GetBool("enabled"); }
            set { SetBool("enabled", value); }
        }

        /// <summary>
        /// Enable addWithKeyModifier option
        /// </summary>
        public bool? AddWithKeyModifier
        {
            get { return GetBool("addWithKeyModifier"); }
            set { SetBool("addWithKeyModifier", value); }
        }

        /// <summary>
        /// Enable to show checkboxes
        /// </summary>
        public bool? ShowCheckBoxes
        {
            get { return GetBool("showCheckboxes"); }
            set { SetBool("showCheckboxes", value); }
        }

        /// <summary>
        /// Get/Set item separator
        /// </summary>
        public string ItemSeparator
        {
            get { return GetString("itemSeparator"); }
            set { SetString("itemSeparator", value); }
        }
        #endregion
    }
}