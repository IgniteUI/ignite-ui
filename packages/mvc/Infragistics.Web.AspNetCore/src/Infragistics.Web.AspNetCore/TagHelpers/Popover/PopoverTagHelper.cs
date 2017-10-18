using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Popover
{

    [HtmlTargetElement(Constants.PopoverTagHelper.ElementName)]
    [RestrictChildren(Constants.HeaderTemplateTagHelper.ElementName,
        Constants.ContentTemplate.ElementName)]
    public class PopoverTagHelper : PopoverModel
    {
        public PopoverTagHelper(IHtmlHelper htmlHelper) :
          base(htmlHelper)
        {

        }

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
        [HtmlAttributeName(Constants.PopoverTagHelper.ShowingEventAttributeName)]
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
        [HtmlAttributeName(Constants.PopoverTagHelper.ShownEventAttributeName)]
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
        [HtmlAttributeName(Constants.PopoverTagHelper.HidingEventAttributeName)]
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
        [HtmlAttributeName(Constants.PopoverTagHelper.HiddenEventAttributeName)]
        public string Hidden
        {
            get { return _hidden; }
            set
            {
                _hidden = value;
                this.ClientEvents.Add(_hidden, value);
            }
        }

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
            context.Items.Add<PopoverTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new PopoverRenderer(this.HtmlHelper, this);
            output.TagName = string.Empty;

            output.Content.AppendHtml(renderer.Render());
        }
    }
}
