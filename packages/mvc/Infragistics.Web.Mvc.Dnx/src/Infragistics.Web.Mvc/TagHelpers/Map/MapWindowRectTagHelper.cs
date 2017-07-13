using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.MapWindowRectTagHelper.ElementName,
        ParentTag = Constants.MapTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class MapWindowRectTagHelper : CanvasRectModel
    {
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

            context.Items.Get<MapTagHelper>().WindowRect = this;
            output.SuppressOutput();
        }
    }
}
