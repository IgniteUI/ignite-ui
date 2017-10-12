using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Notifier
{
    [HtmlTargetElement(Constants.NotifierTagHelper.ElementName)]
    [RestrictChildren(Constants.NotifierMessagesTagHelper.ElementName,
        Constants.HeaderTemplateTagHelper.ElementName,
        Constants.ContentTemplateTagHelper.ElementName)]
    public class NotifierTagHelper : NotifierModel
    {
        public NotifierTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        #region Event Mappings
        private string _showing;

        /// <summary>
        /// Event fired before a popover is shown.
        /// Return false in order to cancel action.
        /// Function takes arguments evt and ui.
        /// Use ui.element to get the element the popover will show for.
        /// Use ui.content to get or set the content to be shown as a string.
        /// Use ui.popover to get the popover element showing.
        /// Use ui.owner to get reference to the igPopover widget
        /// </summary>
        [HtmlAttributeName(Constants.NotifierTagHelper.ShowingEventAttributeName)]
        public string Showing
        {
            get { return _showing; }
            set
            {
                _showing = value;
                this.ClientEvents.Add(_showing, value);
            }
        }

        private string _shown;

        /// <summary>
        /// Event fired after popover is shown.
        /// Function takes arguments evt and ui.
        /// Use ui.element to get the element the popover showed for.
        /// Use ui.content to get or set the content was shown as a string.
        /// Use ui.popover to get the popover element shown.
        /// Use ui.owner to get reference to the igPopover widget
        /// </summary>
        [HtmlAttributeName(Constants.NotifierTagHelper.ShownEventAttributeName)]
        public string Shown
        {
            get { return _shown; }
            set
            {
                _shown = value;
                this.ClientEvents.Add(_shown, value);
            }
        }

        private string _hiding;

        /// <summary>
        /// Event fired before a popover is hidden.
        /// Return false in order to cancel action.
        /// Function takes arguments evt and ui.
        /// Use ui.element to get the element the popover will hide for.
        /// Use ui.content to get the current content displayed in the popover as a string.
        /// Use ui.popover to get the popover element hiding.
        /// Use ui.owner to get reference to the igPopover widget
        /// </summary>
        [HtmlAttributeName(Constants.NotifierTagHelper.HidingEventAttributeName)]
        public string Hiding
        {
            get { return _hiding; }
            set
            {
                _hiding = value;
                this.ClientEvents.Add(_hiding, value);
            }
        }

        private string _hidden;

        /// <summary>
        /// Event fired after popover is hidden.
        /// Function takes arguments evt and ui.
        /// Use ui.element to get the element the popover hid for.
        /// Use ui.content to get the current content displayed in the popover as a string.
        /// Use ui.popover to get the popover element hidden.
        /// Use ui.owner to get reference to the igPopover widget
        /// </summary>
        [HtmlAttributeName(Constants.NotifierTagHelper.HiddenEventAttributeName)]
        public string Hidden
        {
            get { return _hidden; }
            set
            {
                _hidden = value;
                this.ClientEvents.Add(_hidden, value);
            }
        }
        #endregion

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            this.ContextualizeViewContext();

            context.Items.Add<NotifierTagHelper>(this);
            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new NotifierRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
