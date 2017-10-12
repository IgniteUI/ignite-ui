using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    public partial class RadialMenuItemModel
        : RadialMenuItemBaseModel
    {
        /// <summary>
        /// Returns "button"
        /// </summary>
        protected override string ItemType
        {
            get { return "button"; }
        }

        /// <summary>
        /// The caption/header for the item
        /// </summary>
        public string Header
        {
            get
            {
                return GetString("header");
            }
            set
            {
                SetString("header", value);
            }
        }

        /// <summary>
        /// The name of the child item that represents the most recently interacted with child.
        /// </summary>
        public string RecentItemName
        {
            get
            {
                return GetString("recentItemName");
            }
            set
            {
                SetString("recentItemName", value);
            }
        }

        /// <summary>
        /// The child items for the item.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<RadialMenuItemBaseModel> Items
        {
            get { return GetIEnumerable<List<RadialMenuItemBaseModel>>("items"); }
            set { SetIEnumerable("items", value); }
        }
    }
}