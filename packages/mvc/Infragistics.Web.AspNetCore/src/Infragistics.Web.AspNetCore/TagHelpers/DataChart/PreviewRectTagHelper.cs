using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.DataChart
{
    [HtmlTargetElement(Constants.PreviewRectTagHelper.ElementName,
        ParentTag = Constants.DataChartTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class PreviewRectTagHelper : CanvasRectModel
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

            context.Items.Get<DataChartTagHelper>().PreviewRect = this;
            output.SuppressOutput();
        }
    }
}
