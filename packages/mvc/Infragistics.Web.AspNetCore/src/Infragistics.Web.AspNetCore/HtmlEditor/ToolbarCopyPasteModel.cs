using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// 
    /// </summary>
    public class ToolbarCopyPasteModel : ModelBase, IToolbarModel
    {
        #region Constants 
        private const string DefaultName = "copyPasteToolbar";
        private const string DefaultDisplayName = "copy/paste toolbar";
        #endregion

        #region Constructor
        public ToolbarCopyPasteModel() : 
            this(DefaultName, DefaultDisplayName)
        {

        }

        /// <summary>
        /// 
        /// </summary>
        public ToolbarCopyPasteModel(string toolbarName, string displayName)
        {
            SetString("name", toolbarName);
            SetString("displayName", displayName);
        }
        #endregion

        #region Public Properties
        /// <summary>
        /// Set the toolbar name.
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
            set { SetString("name", value); }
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

        #region Copy
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsCopy
        {
            get { return GetBool("isCopy"); }
            set { SetBool("isCopy", value); }
        }
        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string CopyButtonTooltip
        {
            get { return GetString("copyButtonTooltip"); }
            set { SetString("copyButtonTooltip", value); }
        }
        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string CopyButtonIcon
        {
            get { return GetString("copyButtonIcon"); }
            set { SetString("copyButtonIcon", value); }
        }
        #endregion

        #region Cut
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsCut
        {
            get { return GetBool("isCut"); }
            set { SetBool("isCut", value); }
        }
        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string CutButtonTooltip
        {
            get { return GetString("cutButtonTooltip"); }
            set { SetString("cutButtonTooltip", value); }
        }
        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string CutButtonIcon
        {
            get { return GetString("cutButtonIcon"); }
            set { SetString("cutButtonIcon", value); }
        }
        #endregion

        #region Paste
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsPaste
        {
            get { return GetBool("isPaste"); }
            set { SetBool("isPaste", value); }
        }
        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string PasteButtonTooltip
        {
            get { return GetString("pasteButtonTooltip"); }
            set { SetString("pasteButtonTooltip", value); }
        }
        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string PasteButtonIcon
        {
            get { return GetString("pasteButtonIcon"); }
            set { SetString("pasteButtonIcon", value); }
        }
        #endregion

        #region Undo
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsUndo
        {
            get { return GetBool("isUndo"); }
            set { SetBool("isUndo", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string UndoButtonTooltip
        {
            get { return GetString("undoButtonTooltip"); }
            set { SetString("undoButtonTooltip", value); }
        }
        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string UndoButtonIcon
        {
            get { return GetString("undoButtonIcon"); }
            set { SetString("undoButtonIcon", value); }
        }
        #endregion

        #region Redo
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsRedo
        {
            get { return GetBool("isRedo"); }
            set { SetBool("isRedo", value); }
        }
        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string RedoButtonTooltip
        {
            get { return GetString("redoButtonTooltip"); }
            set { SetString("redoButtonTooltip", value); }
        }
        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string RedoButtonIcon
        {
            get { return GetString("redoButtonIcon"); }
            set { SetString("redoButtonIcon", value); }
        }
        #endregion
        #endregion
    }
}