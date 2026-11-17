using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the Formatting toolbar.
    /// </summary>
    public class ToolbarFormattingModel : ModelBase, IToolbarModel
    {
        #region Constants 
        private const string DefaultName = "formattingToolbar";
        private const string DefaultDisplayName = "text formatting toolbar";
        #endregion

        #region Constructor
        public ToolbarFormattingModel() : 
            this(DefaultName, DefaultDisplayName)
        {
            
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="ToolbarFormattingModel"/> class.
        /// </summary>
        /// <param name="toolbarName">Name of the toolbar.</param>
        /// <param name="displayName">The display name.</param>
        public ToolbarFormattingModel(string toolbarName, string displayName)
        {
            SetString("name", toolbarName);
            SetString("displayName", displayName);
        }
        #endregion

        #region Public Properties
        /// <summary>
        /// Gets the name.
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

        #region Justify Left
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsJustifyLeft
        {
            get { return GetBool("isJustifyleft"); }
            set { SetBool("isJustifyleft", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string JustifyLeftButtonTooltip
        {
            get { return GetString("justifyleftButtonTooltip"); }
            set { SetString("justifyleftButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string JustifyLeftButtonIcon
        {
            get { return GetString("justifyleftButtonIcon"); }
            set { SetString("justifyleftButtonIcon", value); }
        }
        #endregion

        #region Justify Center
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsJustifyCenter
        {
            get { return GetBool("isJustifycenter"); }
            set { SetBool("isJustifycenter", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string JustifyCenterButtonTooltip
        {
            get { return GetString("justifycenterButtonTooltip"); }
            set { SetString("justifycenterButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string JustifyCenterButtonIcon
        {
            get { return GetString("justifycenterButtonIcon"); }
            set { SetString("justifycenterButtonIcon", value); }
        }
        #endregion

        #region Justify Right

        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsJustifyRight
        {
            get { return GetBool("isJustifyright"); }
            set { SetBool("isJustifyright", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string JustifyRightButtonTooltip
        {
            get { return GetString("justifyrightButtonTooltip"); }
            set { SetString("justifyrightButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string JustifyRightButtonIcon
        {
            get { return GetString("justifyrightButtonIcon"); }
            set { SetString("justifyrightButtonIcon", value); }
        }
        #endregion

        #region Justifyfull
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsJustifyFull
        {
            get { return GetBool("isJustifyfull"); }
            set { SetBool("isJustifyfull", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string JustifyFullButtonTooltip
        {
            get { return GetString("justifyfullButtonTooltip"); }
            set { SetString("justifyfullButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string JustifyFullButtonIcon
        {
            get { return GetString("justifyfullButtonIcon"); }
            set { SetString("justifyfullButtonIcon", value); }
        }
        #endregion


        #endregion
    }
}
