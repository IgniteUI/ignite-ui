using Infragistics.Web.Mvc.TagHelpers.Upload;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Loader
{
    [HtmlTargetElement(Constants.LoaderTagHelper.ElementName, 
        TagStructure = TagStructure.WithoutEndTag)]
    public class LoaderTagHelper : LoaderModel
    {
        public LoaderTagHelper(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
            
        }

        public override void Process(TagHelperContext context, TagHelperOutput output)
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
            this.HtmlHelper.ViewContext.HttpContext.Items["useLoader"] = true;
            var renderer = new LoaderRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
