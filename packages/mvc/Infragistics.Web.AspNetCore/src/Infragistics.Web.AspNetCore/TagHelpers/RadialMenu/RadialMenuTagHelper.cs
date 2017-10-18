using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.RadialMenu
{
    [HtmlTargetElement(Constants.RadialMenuTagHelper.ElementName)]
    [RestrictChildren(Constants.ItemsTagHelper.ElementName)]
    public class RadialMenuTagHelper : RadialMenuModel
    {
        public RadialMenuTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _closed;

        /// <summary>
        /// Event that occurs when the isOpen of the radial menu is changed to false.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuTagHelper.ClosedEventAttributeName)]
        public string Closed
        {
            get { return _closed; }
            set
            {
                _closed = value;
                ClientEvents.Add(RadialMenuClientEvents.Closed, _closed);
            }
        }

        private string _opened;

        /// <summary>
        /// Event that occurs when the isOpen of the radial menu is changed to true.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuTagHelper.OpenedEventAttributeName)]
        public string Opened
        {
            get { return _opened; }
            set
            {
                _opened = value;
                ClientEvents.Add(RadialMenuClientEvents.Opened, _opened);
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

            context.Items.Add<RadialMenuTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new RadialMenuRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
