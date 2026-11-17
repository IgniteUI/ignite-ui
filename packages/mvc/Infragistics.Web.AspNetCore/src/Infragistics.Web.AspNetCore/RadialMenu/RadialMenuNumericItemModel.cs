using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    public partial class RadialMenuNumericItemModel
        : RadialMenuItemModel
    {
        /// <summary>
        /// Returns "numericitem"
        /// </summary>
        protected override string ItemType
        {
            get { return "numericitem"; }
        }

        /// <summary>
        /// The value for the item
        /// </summary>
        public double? Value
        {
            get
            {
                return GetDouble("value");
            }
            set
            {
                SetDouble("value", value);
            }
        }
    }
}