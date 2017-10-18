using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    public partial class RadialMenuColorItemBaseModel
        : RadialMenuItemModel
    {
        /// <summary>
        /// Gets or sets the color of the item.
        /// </summary>
        /// <value>The color of the item.</value>
        public string Color
        {
            get
            {
                return GetString("color");
            }
            set
            {
                SetString("color", value);
            }
        }
    }
}