using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// 
    /// </summary>
    public class ToolbarInsertObjectModel : ModelBase, IToolbarModel
    {
        #region Constants
        private const string DefaultName = "insertObjectToolbar";
        private const string DefaultDisplayName = "objects insertion toolbar";
        #endregion

        #region Constructor
        public ToolbarInsertObjectModel()
            : this(DefaultName, DefaultDisplayName)
        {
            
        }

        /// <summary>
        /// 
        /// </summary>
        public ToolbarInsertObjectModel(string toolbarName, string displayName)
        {
            SetString("name", toolbarName);
            SetString("displayName", displayName);
        }
        #endregion

        #region Public Properties
        /// <summary>
        /// Get the toolbar name.
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
        }

        /// <summary>
        /// Gets the display name.
        /// </summary>
        public string DisplayName
        {
            get { return GetString("displayName"); }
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
        /// Gets or sets a value indicating whether this <see cref="IToolbarModel"/> is expanded.
        /// </summary>
        /// <value>
        ///   <c>true</c> if expanded; otherwise, <c>false</c>.
        /// </value>
        public bool? Expanded
        {
            get
            {
                return GetBool("expanded");
            }
            set
            {
                SetBool("expanded", value);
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

        #region Image
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsImage
        {
            get { return GetBool("isImage"); }
            set { SetBool("isImage", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string ImageButtonTooltip
        {
            get { return GetString("imageButtonTooltip"); }
            set { SetString("imageButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string ImageButtonIcon
        {
            get { return GetString("imageButtonIcon"); }
            set { SetString("imageButtonIcon", value); }
        }
        #endregion

        #region Link
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsLink
        {
            get { return GetBool("isLink"); }
            set { SetBool("isLink", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string LinkButtonTooltip
        {
            get { return GetString("linkButtonTooltip"); }
            set { SetString("linkButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string LinkButtonIcon
        {
            get { return GetString("linkButtonIcon"); }
            set { SetString("linkButtonIcon", value); }
        }
        #endregion

        #region Table
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsTable
        {
            get { return GetBool("isTable"); }
            set { SetBool("isTable", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string TableButtonTooltip
        {
            get { return GetString("tableButtonTooltip"); }
            set { SetString("tableButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string TableButtonIcon
        {
            get { return GetString("tableButtonIcon"); }
            set { SetString("tableButtonIcon", value); }
        }

        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsAddRow
        {
            get { return GetBool("isAddRow"); }
            set { SetBool("isAddRow", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string AddRowButtonTooltip
        {
            get { return GetString("addRowButtonTooltip"); }
            set { SetString("addRowButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string AddRowButtonIcon
        {
            get { return GetString("addRowButtonIcon"); }
            set { SetString("addRowButtonIcon", value); }
        }

        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsAddColumn
        {
            get { return GetBool("isAddColumn"); }
            set { SetBool("isAddColumn", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string AddColumnButtonTooltip
        {
            get { return GetString("addColumnButtonTooltip"); }
            set { SetString("addColumnButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string AddColumnButtonIcon
        {
            get { return GetString("addColumnButtonIcon"); }
            set { SetString("addColumnButtonIcon", value); }
        }

        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsRemoveRow
        {
            get { return GetBool("isRemoveRow"); }
            set { SetBool("isRemoveRow", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string RemoveRowButtonTooltip
        {
            get { return GetString("removeRowButtonTooltip"); }
            set { SetString("removeRowButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string RemoveRowButtonIcon
        {
            get { return GetString("removeRowButtonIcon"); }
            set { SetString("removeRowButtonIcon", value); }
        }

        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsRemoveColumn
        {
            get { return GetBool("isRemoveColumn"); }
            set { SetBool("isRemoveColumn", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string RemoveColumnButtonTooltip
        {
            get { return GetString("removeColumnButtonTooltip"); }
            set { SetString("removeColumnButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string RemoveColumnButtonIcon
        {
            get { return GetString("removeColumnButtonIcon"); }
            set { SetString("removeColumnButtonIcon", value); }
        }
        #endregion

        #endregion
    }
}