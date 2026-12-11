using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model class for the options for an item in an igRadialMenu
    /// </summary>
    public partial class RadialMenuItemBaseModel : ModelWidgetBase
    {
        #region Constructor
        /// <summary>
        /// Initializes a new <see cref="RadialMenuItemBaseModel"/>
        /// </summary>
        public RadialMenuItemBaseModel()
        {
            this.Type = this.ItemType;
        }

        /// <summary>
        /// Returns a string used to identify the Type of item to be created.
        /// </summary>
        protected abstract string ItemType
        {
            get;
        }
        #endregion //Constructor

        /// <summary>
        /// The name of the item
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
            set { SetString("name", value); }
        }
        /// <summary>
        /// Gets or sets the item Type.
        /// </summary>
        internal string Type
        {
            get
            {
                return GetString("type");
            }
            set
            {
                SetString("type", value);
            }
        }

    }
}