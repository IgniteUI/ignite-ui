#region using
using System;

using System.Text;

using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model used by MaskEditor.
    /// </summary>
    public class MaskEditorModel : TextEditorModel
    {
        public MaskEditorModel() :
            base()
        {

        }

        public MaskEditorModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        #region Public Properties
        /// <summary>
        /// Sets gets custom regional settings for editor.
        /// Note: If it is string, then $.ig.regional[stringValue] is assumed and should be availble on the client.
        /// </summary>
        public new object Regional
        {
            get { return this.GetValue<object>("regional"); }
            set { this.SetValue<object>("regional", value); }
        }

        /// <summary>
        /// Sets gets input mask. Mask may include filter-flags and literal characters.
        /// </summary>
        /// <remarks>
        /// Literal characters are part of mask which cannot be modified by end user. In order to use a filter-flag as a literal character, the escape "\\" character should be used.
        /// Default is "CCCCCCCCCC"
        /// Note: optional flags/entries affect the value returned by get of the "value" and "text" methods.
        /// List of filter-flags:
        /// C: any keyboard character. Entry is optional.
        /// &amp;: any keyboard character. Entry is required.
        /// a: letter or digit character. Entry is optional.
        /// A: letter or digit character. Entry is required.
        /// ?: letter character. Entry is optional.
        /// L: letter character. Entry is required.
        /// 9: digit character. Entry is optional.
        /// 0: digit character. Entry is required.
        /// #: digit character or "+" or "_". Entry is optional with replacement by "emptyPositionChar" or by "padChar".
        /// &gt;: all letters to the right are converted to the upper case. In order to disable conversion, the "&gt;" flag should be used again.
        /// &lt;: all letters to the right are converted to the lower case. In order to disable conversion, the "&lt;" flag should be used again.
        /// </remarks>
        public string InputMask
        {
            get { return this.GetString("inputMask"); }
            set { this.SetString("inputMask", value); }
        }

        /// <summary>
        /// Sets data mode. That affects the get/set value method and paste operation.
        /// </summary>
        [HtmlAttributeName("ig-data-mode")]
        public MaskEditorDataMode? DataMode
        {
            get { return GetStringEnum<MaskEditorDataMode>("dataMode"); }
            set { SetCamelizedStringEnum<MaskEditorDataMode>("dataMode", value); }
        }

        /// <summary>
        /// Sets the character which is used as prompt in edit mode for available entry position. Default is the '_' char.
        /// </summary>
        public char? UnfilledCharsPrompt
        {
            get { return this.GetChar("unfilledCharsPrompt"); }
            set { this.SetChar("unfilledCharsPrompt", value); }
        }

        /// <summary>
        /// Sets the character which is used as replacement of not-filled required position in mask when editor is in display mode (not focused).
        /// Default is the '^' char.
        /// </summary>
        public char? PadCharacter
        {
            get { return this.GetChar("padChar"); }
            set { this.SetChar("padChar", value); }
        }

        /// <summary>
        /// Sets the character which is used as replacement of not-filled required position in mask when application calls get for the "value" or for the "text" methods.
        /// Default is the '*' char.
        /// </summary>
        public char? EmptyCharacter
        {
            get { return this.GetChar("emptyChar"); }
            set { this.SetChar("emptyChar", value); }
        }

        /// <summary>
        /// The name of the widget this model will instantiate.
        /// </summary>
        public override string WidgetName
        {
            get { return "igMaskEditor"; }
        }

        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "MaskEditor"; }
        }

        #endregion // Public Properties
    }
}