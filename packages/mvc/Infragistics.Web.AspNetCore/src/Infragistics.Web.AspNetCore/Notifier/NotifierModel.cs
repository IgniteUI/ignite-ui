using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the igNotifier widget
    /// </summary>
    public class NotifierModel : PopoverModel
    {
        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public NotifierModel()
        {
        }

        /// <summary>
        /// Constructor for injecting hmtlHelper into the TagHelper
        /// </summary>
        /// <param name="htmlHelper">The html helper</param>
        public NotifierModel(IHtmlHelper htmlHelper)
            : base(htmlHelper)
        {
        }
        #endregion

        /// <summary>
        /// Gets or sets the current state of the igNotifier messages. Default is info.
        /// State controls what CSS classes are applied to the messages and target and has interactions with other options as well.
        /// </summary>
        public NotifierState? State
        {
            get { return this.GetStringEnum<NotifierState>("state"); }
            set { this.SetStringEnum<NotifierState>("state", value); }
        }
        /// <summary>
        /// Controls the level of notifications shown by automatic and manual messages using the notify() method. Default is success.
        /// </summary>
        public NotifierState? NotifyLevel
        {
            get { return this.GetStringEnum<NotifierState>("notifyLevel"); }
            set { this.SetStringEnum<NotifierState>("notifyLevel", value); }
        }
        /// <summary>
        /// Controls where the popover DOM should be attached to (only applies to popovers). Should be a valid jQuery selector for the element.
        /// Default is "body"
        /// </summary>
        public string AppendTo
        {
            get { return this.GetString("appendTo"); }
            set { this.SetString("appendTo", value); }
        }
        /// <summary>
        /// Controls the positioning mode of messages.
        /// Default is auto which uses popover for info and warning messages and inline for errors and success.
        /// </summary>
        public NotifierMode? Mode
        {
            get { return this.GetStringEnum<NotifierMode>("mode"); }
            set { this.SetStringEnum<NotifierMode>("mode", value); }
        }

        /// <summary>
        /// Allows setting the respective state CSS on the target element (used to apply border color by default)
        /// </summary>
        public bool? AllowCSSOnTarget
        {
            get { return this.GetBool("allowCSSOnTarget"); }
            set { this.SetBool("allowCSSOnTarget", value); }
        }

        /// <summary>
        /// A set of default messages for each state.
        /// </summary>
        [HtmlAttributeNotBound]
        public NotifierMessages Messages
        {
            get { return this.GetModel<NotifierMessages>("messages"); }
            set { this.SetModel<NotifierMessages>("messages", value); }
        }

        /// <summary>
        /// Allows rendering a span with the respective state CSS to display jQuery UI framework icons. Default is false.
        /// </summary>
        public bool? ShowIcon
        {
            get { return this.GetBool("showIcon"); }
            set { this.SetBool("showIcon", value); }
        }

        /// <summary>
        /// Gets or sets the distance in pixels a notification popover slides outwards as it's shown. Default is 5.
        /// </summary>
        public int? AnimationSlideDistance
        {
            get { return GetInt("animationSlideDistance"); }
            set { SetInt("animationSlideDistance", value); }
        }

        /// <summary>
        /// The name of the widget this model will instantiate.
        /// </summary>
        public override string WidgetName
        {
            get { return "igNotifier"; }
        }

        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "Notifier"; }
        }

    }

    /// <summary>
    /// Messages model for the igNotifier
    /// </summary>
    public class NotifierMessages : ModelBase
    {
        /// <summary>
        /// Default constructor with no messages
        /// </summary>
        public NotifierMessages() { }

        /// <summary>
        /// Constructor with all types of messages
        /// </summary>
        /// <param name="success"></param>
        /// <param name="info"></param>
        /// <param name="warning"></param>
        /// <param name="error"></param>
        public NotifierMessages(string success, string info, string warning, string error)
        {
            this.Success = success;
            this.Info = info;
            this.Warning = warning;
            this.Error = error;
        }
        /// <summary>
        /// Deafult success message.
        /// </summary>
        public string Success
        {
            get { return this.GetString("success"); }
            set { this.SetString("success", value); }
        }
        /// <summary>
        /// Deafult info message.
        /// </summary>
        public string Info
        {
            get { return this.GetString("info"); }
            set { this.SetString("info", value); }
        }
        /// <summary>
        /// Deafult warning message.
        /// </summary>
        public string Warning
        {
            get { return this.GetString("warning"); }
            set { this.SetString("warning", value); }
        }
        /// <summary>
        /// Deafult error message.
        /// </summary>
        public string Error
        {
            get { return this.GetString("error"); }
            set { this.SetString("error", value); }
        }
    }
}