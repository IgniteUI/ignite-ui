#region using
using System;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Infragistics.Web.Mvc.Framework;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing options available for the Dialog.
    /// </summary>
    public class DialogModel : LocalizationBaseModel
    {
        #region Constructor
        /// <summary>
        /// Create DialogModel
        /// </summary>
        public DialogModel()
        {
        }

        /// <summary>
        /// Inject htmlHelper to TagHelper
        /// </summary>
        /// <param name="htmlHelper"></param>
        protected DialogModel(IHtmlHelper htmlHelper)
            : base(htmlHelper)
        {
        }
        #endregion

        #region Properties: string
        /// <summary>
        /// Sets the ID of the dialog.
        /// <p class="body">Note: that property has no effect if ContentJquerySelector or ContentID is set.</p>
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets the jquery selector which is used as content for the dialog.
        /// <p class="body">Notes:<br></br>
        /// 1. The content of dialog is built by $(value).<br></br>
        /// 2. The ContentHTML and ContentID have priority over that property.
        /// 3. The ID property is not used.
        /// </p>
        /// </summary>
        public string ContentJquerySelector { get; set; }

        /// <summary>
        /// Sets the ID of html element which is used as content for the dialog.
        /// <p class="body">Notes:<br></br>
        /// 1. The content of dialog is built by $("#" + value).<br></br>
        /// 2. That property has priority over ContentJquerySelector.<br></br>
        /// 3. The ContentHTML has priority over that property.<br></br>
        /// 4. The ID property is not used.
        /// </p>
        /// </summary>
        public string ContentID { get; set; }

        /// <summary>
        /// Sets the HTML which is used as content for the dialog.
        /// <p class="body">Notes:<br></br>
        /// 1. The content of dialog is built by $("&lt;div id=" + ID + "&gt;" + value + "&lt;/div&gt;").<br></br>
        /// 2. That property has priority over possible ContentID and ContentJquerySelector.
        /// 3. The single quote character is not supported within html. The double quote should be used instead.
        /// </p>
        /// </summary>
        public string ContentHTML { get; set; }

        /// <summary>
        /// Sets name of css class which is applied to the SPAN element located on the left side of header.
        /// </summary>
        public string ImageClass
        {
            get { return this.GetString("imageClass"); }
            set { this.SetString("imageClass", value); }
        }

        /// <summary>
        /// Sets text which appears in header of dialog.
        /// </summary>
        public string HeaderText
        {
            get { return this.GetStringWithEscapeFilter("headerText"); }
            set { this.SetStringWithEscapeFilter("headerText", value); }
        }

        /// <summary>
        /// Sets text which appears in footer of dialog.
        /// </summary>
        public string FooterText
        {
            get { return this.GetStringWithEscapeFilter("footerText"); }
            set { this.SetStringWithEscapeFilter("footerText", value); }
        }

        /// <summary>
        /// Sets jquery selector for html element, which will be used as container for dialog.
        /// <p class="body">Dialog will be locked in bounds of that container. That includes not only dragging/resizing, but also maximized state.</p>
        /// </summary>
        public string Container
        {
            get { return this.GetString("container"); }
            set { this.SetString("container", value); }
        }

        /// <summary>
        /// Sets initial height of dialog.
        /// <p class="body">Number and valid html size-units can be used.</p>
        /// </summary>
        public string Height
        {
            get { return this.GetString("height"); }
            set { this.SetString("height", value); }
        }

        /// <summary>
        /// Sets initial width of dialog.
        /// <p class="body">Number and valid html size-units can be used.</p>
        /// </summary>
        public string Width
        {
            get { return this.GetString("width"); }
            set { this.SetString("width", value); }
        }

        /// <summary>
        /// Sets animation applied to dialog when it is opened.
        /// <p class="body">That can be any value supported by jquery show(param) method.</p>
        /// </summary>
        public string OpenAnimation
        {
            get { return this.GetString("openAnimation"); }
            set { this.SetString("openAnimation", value); }
        }

        /// <summary>
        /// Sets animation applied to dialog when it is closed.
        /// <p class="body">That can be any value supported by jquery hide(param) method.</p>
        /// </summary>
        public string CloseAnimation
        {
            get { return this.GetString("closeAnimation"); }
            set { this.SetString("closeAnimation", value); }
        }

        /// <summary>
        /// Sets title for close button in header of dialog.
        /// </summary>
        public string CloseButtonTitle
        {
            get { return this.GetStringWithEscapeFilter("closeButtonTitle"); }
            set { this.SetStringWithEscapeFilter("closeButtonTitle", value); }
        }

        /// <summary>
        /// Sets title for minimize button in header of dialog.
        /// </summary>
        public string MinimizeButtonTitle
        {
            get { return this.GetStringWithEscapeFilter("minimizeButtonTitle"); }
            set { this.SetStringWithEscapeFilter("minimizeButtonTitle", value); }
        }

        /// <summary>
        /// Sets title for maximize button in header of dialog.
        /// </summary>
        public string MaximizeButtonTitle
        {
            get { return this.GetStringWithEscapeFilter("maximizeButtonTitle"); }
            set { this.SetStringWithEscapeFilter("maximizeButtonTitle", value); }
        }

        /// <summary>
        /// Sets title for pin button in header of dialog.
        /// </summary>
        public string PinButtonTitle
        {
            get { return this.GetStringWithEscapeFilter("pinButtonTitle"); }
            set { this.SetStringWithEscapeFilter("pinButtonTitle", value); }
        }

        /// <summary>
        /// Sets title for unpin button in header of dialog.
        /// </summary>
        public string UnpinButtonTitle
        {
            get { return this.GetStringWithEscapeFilter("unpinButtonTitle"); }
            set { this.SetStringWithEscapeFilter("unpinButtonTitle", value); }
        }

        /// <summary>
        /// Sets title for restore button in header of dialog.
        /// </summary>
        public string RestoreButtonTitle
        {
            get { return this.GetStringWithEscapeFilter("restoreButtonTitle"); }
            set { this.SetStringWithEscapeFilter("restoreButtonTitle", value); }
        }

        /// <summary>
        /// Sets name of css class which is applied to the main DIV element of dialog.
        /// </summary>
        public string DialogClass
        {
            get { return this.GetString("dialogClass"); }
            set { this.SetString("dialogClass", value); }
        }

        /// <summary>
        /// Sets temporary value for src, which is used while changing parent of base element if it is instance of IFRAME. That is allows to get around possible javascript exceptions under IE.
        /// That property has effect only when ContentID or ContentJquerySelector or ContentHTML point to IFRAME.
        /// </summary>
        public string TemporaryUrl
        {
            get { return this.GetStringWithEscapeFilter("temporaryUrl"); }
            set { this.SetStringWithEscapeFilter("temporaryUrl", value); }
        }

        /// <summary>
        /// Sets javascript statement which defines initial position of dialog. That can be value supported by jquery.position or it can be "[x, y]", where numeric x and y reresent left and top corners of dialog.
        /// </summary>
        public string Position
        {
            get { return this.GetJSLiteral("position"); }
            set { this.SetJSLiteral("position", value); }
        }
        #endregion

        #region Properties: int
        /// <summary>
        /// Sets minimum width of dialog in pixels.
        /// </summary>
        public int? MinWidth
        {
            get { return this.GetInt("minWidth"); }
            set { this.SetInt("minWidth", value); }
        }

        /// <summary>
        /// Sets maximum width of dialog in pixels.
        /// </summary>
        public int? MaxWidth
        {
            get { return this.GetInt("maxWidth"); }
            set { this.SetInt("maxWidth", value); }
        }

        /// <summary>
        /// Sets minimum height of dialog in pixels.
        /// </summary>
        public int? MinHeight
        {
            get { return this.GetInt("minHeight"); }
            set { this.SetInt("minHeight", value); }
        }

        /// <summary>
        /// Sets maximum height of dialog in pixels.
        /// </summary>
        public int? MaxHeight
        {
            get { return this.GetInt("maxHeight"); }
            set { this.SetInt("maxHeight", value); }
        }

        /// <summary>
        /// Sets tabIndex attribute to dialog.
        /// </summary>
        public int? TabIndex
        {
            get { return this.GetInt("tabIndex"); }
            set { this.SetInt("tabIndex", value); }
        }

        /// <summary>
        /// Sets zIndex attribute to dialog.
        /// </summary>
        public int? ZIndex
        {
            get { return this.GetInt("zIndex"); }
            set { this.SetInt("zIndex", value); }
        }
        #endregion

        #region Properties: bool
        /// <summary>
        /// Sets pinned state of dialog.
        /// </summary>
        public bool? Pinned
        {
            get { return this.GetBool("pinned"); }
            set { this.SetBool("pinned", value); }
        }

        /// <summary>
        /// Sets visibility of close button in header of dialog.
        /// </summary>
        public bool? ShowCloseButton
        {
            get { return this.GetBool("showCloseButton"); }
            set { this.SetBool("showCloseButton", value); }
        }

        /// <summary>
        /// Sets visibility of maximized button in header of dialog.
        /// </summary>
        public bool? ShowMaximizeButton
        {
            get { return this.GetBool("showMaximizeButton"); }
            set { this.SetBool("showMaximizeButton", value); }
        }

        /// <summary>
        /// Sets visibility of minimized button in header of dialog.
        /// </summary>
        public bool? ShowMinimizeButton
        {
            get { return this.GetBool("showMinimizeButton"); }
            set { this.SetBool("showMinimizeButton", value); }
        }

        /// <summary>
        /// Sets visibility of pin button in header of dialog.
        /// </summary>
        public bool? ShowPinButton
        {
            get { return this.GetBool("showPinButton"); }
            set { this.SetBool("showPinButton", value); }
        }

        /// <summary>
        /// Sets ability to automatically pin dialog, when it was minimized.
        /// </summary>
        public bool? PinOnMinimized
        {
            get { return this.GetBool("pinOnMinimized"); }
            set { this.SetBool("pinOnMinimized", value); }
        }

        /// <summary>
        /// Sets visibility of header.
        /// </summary>
        public bool? ShowHeader
        {
            get { return this.GetBool("showHeader"); }
            set { this.SetBool("showHeader", value); }
        }

        /// <summary>
        /// Sets visibility of footer.
        /// </summary>
        public bool? ShowFooter
        {
            get { return this.GetBool("showFooter"); }
            set { this.SetBool("showFooter", value); }
        }

        /// <summary>
        /// Sets ability to resize dialog by mouse drag over edges of dialog.
        /// </summary>
        public bool? Resizable
        {
            get { return this.GetBool("resizable"); }
            set { this.SetBool("resizable", value); }
        }

        /// <summary>
        /// Sets ability to change location of dialog by mouse drag over header.
        /// </summary>
        public bool? Draggable
        {
            get { return this.GetBool("draggable"); }
            set { this.SetBool("draggable", value); }
        }

        /// <summary>
        /// Sets modal functionality of dialog.
        /// </summary>
        public bool? Modal
        {
            get { return this.GetBool("modal"); }
            set { this.SetBool("modal", value); }
        }

        /// <summary>
        /// Sets ability to process focus and blur events of child elements located in dialog in order to maintain focused state.
        /// </summary>
        public bool? TrackFocus
        {
            get { return this.GetBool("trackFocus"); }
            set { this.SetBool("trackFocus", value); }
        }

        /// <summary>
        /// Sets ability to adjust state of header depending on focused and not-focused states.
        /// <p class="body">Note: the TrackFocus should be enabled.</p>
        /// </summary>
        public bool? EnableHeaderFocus
        {
            get { return this.GetBool("enableHeaderFocus"); }
            set { this.SetBool("enableHeaderFocus", value); }
        }

        /// <summary>
        /// Sets ability to close dialog when it has focus and Esc key was pressed.
        /// </summary>
        public bool? CloseOnEscape
        {
            get { return this.GetBool("closeOnEscape"); }
            set { this.SetBool("closeOnEscape", value); }
        }

        /// <summary>
        /// Sets ability to change state of dialog by dblclick on header.
        /// Dialog will be maximized if its state was normal, or dialog state will be set to normal if it was maximized, or dialog state will be set to normal if it was minimized.
        /// Default value is null which is equivalent to the "auto" flag.
        /// </summary>
        public bool? EnableDblclick
        {
            get
            {
                string val = this.GetString("enableDblclick");
                if (string.IsNullOrEmpty(val) || val.Equals("auto"))
                    return null;
                return val.ToLowerInvariant().Equals("true");
            }
            set
            {
                if (value.HasValue)
                    this.SetBool("enableDblclick", value);
                else
                    this.SetString("enableDblclick", "auto");
            }
        }
        #endregion

        #region Properties: enum, IDictionary<string, object>
        /// <summary>
        /// Sets state of dialog.
        /// </summary>
        public DialogState? State
        {
            get
            {
                int? state = this.GetInt("state");
                if (state == null)
                    return null;
                return (DialogState)((int)state);
            }
            set
            {
                this.SetInt("state", (value == null) ? (int)DialogState.Opened : (int)value);
            }
        }

        /// <summary>
        /// Sets custom attributes for main html element used by control
        /// <p class="body">Dictionary of attributes passed to TagBuilder.MergeAttributes(value).</p>
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }
        #endregion

        #region Public Methods
        /// <summary>
        /// Sets initial position of dialog. That is a wrapper for Position("[" + left + "," + top + "]").
        /// </summary>
        /// <param name="left">Left position of dialog in pixels</param>
        /// <param name="top">Top position of dialog in pixels</param>
        public void SetLeftTop(int left, int top)
        {
            this.Position = "[" + left + "," + top + "]";
        }
        #endregion

        #region Methods
        internal void SetInputName(string name)
        {
            this.SetString("inputName", name);
        }
        internal void AddMainElement()
        {
            IDictionary<string, object> attr = this.HtmlAttributes;
            if (attr == null || attr.Count == 0)
                return;
            TagBuilder mainElem = new TagBuilder("div");
            mainElem.MergeAttributes(attr);
            StringWriter writer = new StringWriter();
            mainElem.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
            string str = "$('" + writer.ToString() + "')";
            this.SetJSLiteral("mainElement", str);
        }
        #endregion
    }
}