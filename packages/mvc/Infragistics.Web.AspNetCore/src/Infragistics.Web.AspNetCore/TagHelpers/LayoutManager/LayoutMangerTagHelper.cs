using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.LayoutManager
{
    [HtmlTargetElement(Constants.LayoutMangerTagHelper.ElementName)]
    [RestrictChildren(Constants.BorderLayoutTagHelper.ElementName,
        Constants.GridLayoutModelTagHelper.ElementName,
        Constants.LayoutConfigurationItemsTagHelper.ElementName)]
    public class LayoutMangerTagHelper : LayoutManagerModel
    {
        public LayoutMangerTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _itemRendering;

        /// <summary>
        /// Event fired before an item is rendered in the container.
        /// </summary>
        [HtmlAttributeName(Constants.LayoutMangerTagHelper.ItemRenderingAttributeName)]
        public string ItemsRendering
        {
            get { return _itemRendering; }
            set
            {
                _itemRendering = value;
                this.ClientEvents.Add(LayoutManagerClientEvents.ItemRendering, _itemRendering);
            }
        }

        private string _itemRendered;

        /// <summary>
        /// Event fired after an item has been rendered in the container.
        /// </summary>
        [HtmlAttributeName(Constants.LayoutMangerTagHelper.ItemRenderedAttributeName)]
        public string ItemsRendered
        {
            get { return _itemRendered; }
            set
            {
                _itemRendered = value;
                this.ClientEvents.Add(LayoutManagerClientEvents.ItemRendered, _itemRendered);
            }
        }

        private string _rendered;

        /// <summary>
        /// Event fired after an item has been rendered in the container.
        /// </summary>
        [HtmlAttributeName(Constants.LayoutMangerTagHelper.ItemRenderedAttributeName)]
        public string Rendered
        {
            get { return _rendered; }
            set
            {
                _rendered = value;
                this.ClientEvents.Add(LayoutManagerClientEvents.Rendered, _rendered);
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
            context.Items.Add<LayoutMangerTagHelper>(this);
            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new LayoutManagerRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
