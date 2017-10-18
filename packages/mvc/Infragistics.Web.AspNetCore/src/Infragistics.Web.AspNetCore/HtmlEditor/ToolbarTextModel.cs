using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{

    /// <summary>
    /// 
    /// </summary>
    public class ToolbarTextModel : ModelBase, IToolbarModel
    {
        #region Constants
        private const string DefaultName = "textToolbar";
        private const string DefaultDisplayName = "text manipulation toolbar";
        #endregion

        #region Constructor
        public ToolbarTextModel() :
            this(DefaultName, DefaultDisplayName)
        {
            
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="ToolbarTextModel"/> class.
        /// </summary>
        /// <param name="toolbarName">Name of the toolbar.</param>
        /// <param name="displayName">The display name.</param>
        public ToolbarTextModel(string toolbarName, string displayName)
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
        }

        /// <summary>
        /// Gets the name.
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

        #region Bold
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsBold
        {
            get { return GetBool("isBold"); }
            set { SetBool("isBold", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string BoldButtonTooltip
        {
            get { return GetString("boldButtonTooltip"); }
            set { SetString("boldButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string BoldButtonIcon
        {
            get { return GetString("boldButtonIcon"); }
            set { SetString("boldButtonIcon", value); }
        }
        #endregion

        #region Italic
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsItalic
        {
            get { return GetBool("isItalic"); }
            set { SetBool("isItalic", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string ItalicButtonTooltip
        {
            get { return GetString("italicButtonTooltip"); }
            set { SetString("italicButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string ItalicButtonIcon
        {
            get { return GetString("italicButtonIcon"); }
            set { SetString("italicButtonIcon", value); }
        }
        #endregion

        #region Underline
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsUnderline
        {
            get { return GetBool("isUnderline"); }
            set { SetBool("isUnderline", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string UnderlineButtonTooltip
        {
            get { return GetString("underlineButtonTooltip"); }
            set { SetString("underlineButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string UnderlineButtonIcon
        {
            get { return GetString("underlineButtonIcon"); }
            set { SetString("underlineButtonIcon", value); }
        }
        #endregion

        #region Strikethrough
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsStrikethrough
        {
            get { return GetBool("isStrikethrough"); }
            set { SetBool("isStrikethrough", value); }
        }
        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string StrikethroughButtonTooltip
        {
            get { return GetString("strikethroughButtonTooltip"); }
            set { SetString("strikethroughButtonTooltip", value); }
        }
        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string StrikethroughButtonIcon
        {
            get { return GetString("strikethroughButtonIcon"); }
            set { SetString("strikethroughButtonIcon", value); }
        }
        #endregion

        #region Increase Font Size
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsIncreaseFont
        {
            get { return GetBool("isIncreaseFont"); }
            set { SetBool("isIncreaseFont", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string IncreaseFontButtonTooltip
        {
            get { return GetString("increaseFontButtonTooltip"); }
            set { SetString("increaseFontButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string IncreaseFontButtonIcon
        {
            get { return GetString("increaseFontButtonIcon"); }
            set { SetString("increaseFontButtonIcon", value); }
        }
        #endregion

        #region Decrease Font Size
        /// <summary>
        /// Indicates the current state of the button.
        /// </summary>
        public bool? IsDecreaseFont
        {
            get { return GetBool("isDecreaseFont"); }
            set { SetBool("isDecreaseFont", value); }
        }

        /// <summary>
        /// The button tooltip.
        /// </summary>
        public string DecreaseFontButtonTooltip
        {
            get { return GetString("decreaseFontButtonTooltip"); }
            set { SetString("decreaseFontButtonTooltip", value); }
        }

        /// <summary>
        /// A CSS class with the button icon.
        /// </summary>
        public string DecreaseFontButtonIcon
        {
            get { return GetString("decreaseFontButtonIcon"); }
            set { SetString("decreaseFontButtonIcon", value); }
        }
        #endregion

        #region Font Family
        /// <summary>
        /// The width of the combo.
        /// </summary>
        public int? FontFamilyComboWidth
        {
            get { return GetInt("fontFamilyComboWidth"); }
            set { SetInt("fontFamilyComboWidth", value); }
        }

        /// <summary>
        /// The height of the combo.
        /// </summary>
        public int? FontFamilyComboHeight
        {
            get { return GetInt("fontFamilyComboHeight"); }
            set { SetInt("fontFamilyComboHeight", value); }
        }

        /// <summary>
        /// The font families combo fonts.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<HtmlEditorFontNames> FontFamilies
        {
            get { return GetIEnumerable<List<HtmlEditorFontNames>>("fontFamilies"); }
            set { SetIEnumerable<List<HtmlEditorFontNames>>("fontFamilies", value); }
        }
        #endregion

        #region Font Size
        /// <summary>
        /// The width of the combo.
        /// </summary>
        public int? FontSizeComboWidth
        {
            get { return GetInt("fontSizeComboWidth"); }
            set { SetInt("fontSizeComboWidth", value); }
        }

        /// <summary>
        /// The height of the combo.
        /// </summary>
        public int? FontSizeComboHeight
        {
            get { return GetInt("fontSizeComboHeight"); }
            set { SetInt("fontSizeComboHeight", value); }
        }

        /// <summary>
        /// Gets or sets the font sizes.
        /// </summary>
        /// <value>
        /// The font sizes.
        /// </value>
        [HtmlAttributeNotBound]
        public List<HtmlEditorFontSizes> FontSizes
        {
            get { return GetIEnumerable<List<HtmlEditorFontSizes>>("fontSizes"); }
            set { SetIEnumerable<List<HtmlEditorFontSizes>>("fontSizes", value); }
        }
        #endregion

        #region Formats
        /// <summary>
        /// The width of the combo.
        /// </summary>
        public int? FormatsListComboWidth
        {
            get { return GetInt("formatsListComboWidth"); }
            set { SetInt("fontSizeComboWidth", value); }
        }

        /// <summary>
        /// The height of the combo.
        /// </summary>
        public int? FormatsListComboHeight
        {
            get { return GetInt("formatsListComboHeight"); }
            set { SetInt("fontSizeComboHeight", value); }
        }


        /// <summary>
        /// Gets or sets the formats list.
        /// </summary>
        /// <value>
        /// The formats list.
        /// </value>
        [HtmlAttributeNotBound]
        public List<HtmlEditorFontFormats> FormatsList
        {
            get { return GetIEnumerable<List<HtmlEditorFontFormats>>("formatsList"); }
            set { SetIEnumerable<List<HtmlEditorFontFormats>>("formatsList", value); }
        }
        #endregion

        #endregion

    }
}