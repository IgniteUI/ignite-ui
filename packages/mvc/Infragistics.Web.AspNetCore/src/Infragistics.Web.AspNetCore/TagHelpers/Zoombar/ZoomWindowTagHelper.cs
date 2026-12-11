using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Zoombar
{
    [HtmlTargetElement(Constants.ZoomWindowTagHelper.ElementName,
        ParentTag = Constants.ZoombarTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ZoomWindowTagHelper : ZoomWindow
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

            context.Items.Get<ZoombarTagHelper>().DefaultZoomWindow = this;
            output.SuppressOutput();
        }
    }
}
