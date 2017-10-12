using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the Formatting toolbar.
    /// </summary>
    public class CustomToolbarModel : ModelBase, IToolbarModel
    {
        #region Constructor
        public CustomToolbarModel()
        {
            
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="CustomToolbarModel"/> class.
        /// </summary>
        /// <param name="toolbarName">The toolbar name.</param>
        /// <param name="displayName">The display name.</param>
        public CustomToolbarModel(string toolbarName, string displayName)
        {
            SetString("name", toolbarName);
            SetString("displayName", displayName);
        }
        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the display name.
        /// </summary>
        public string DisplayName
        {
            get
            {
                return GetString("displayName");
            }
            set
            {
                SetString("displayName", value);
            }
        }

        /// <summary>
        /// Gets or sets the width.
        /// </summary>
        /// <value>
        /// The width.
        /// </value>
        public string Width
        {
            get
            {
                return GetString("width");
            }
            set
            {
                SetString("width", value);
            }
        }

        /// <summary>
        /// Gets or sets the height.
        /// </summary>
        /// <value>
        /// The height.
        /// </value>
        public string Height
        {
            get
            {
                return GetString("height");
            }
            set
            {
                SetString("height", value);
            }
        }

        /// <summary>
        /// Gets or sets the toolbar expanded state.
        /// </summary>
        public bool? Expanded
        {
            get { return GetBool("expanded"); }
            set { SetBool("expanded", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether [allow collapsing].
        /// </summary>
        /// <value>
        ///   <c>true</c> if [allow collapsing]; otherwise, <c>false</c>.
        /// </value>
        public bool? AllowCollapsing
        {
            get
            {
                return GetBool("allowCollapsing");
            }
            set
            {
                SetBool("allowCollapsing", value);
            }
        }

        /// <summary>
        /// The custom toolbar items.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<IToolbarItem> Items
        {
            get { return GetIEnumerable<List<IToolbarItem>>("items"); }
            set { SetIEnumerable<List<IToolbarItem>>("items", value); }
        }
        /// <summary>
        /// The toolbar name.
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
            set
            {
                SetString("name", value);
            }
        }

        /// <summary>
        /// Gets or sets the expand button icon.
        /// </summary>
        /// <value>
        /// The expand button icon.
        /// </value>
        public string ExpandButtonIcon
        {
            get
            {
                return GetString("expandButtonIcon");
            }
            set
            {
                SetString("expandButtonIcon", value);
            }
        }

        /// <summary>
        /// Gets or sets the collapse button icon.
        /// </summary>
        /// <value>
        /// The collapse button icon.
        /// </value>
        public string CollapseButtonIcon
        {
            get
            {
                return GetString("collapseButtonIcon");
            }
            set
            {
                SetString("collapseButtonIcon", value);
            }
        }

        #endregion
    }
}
