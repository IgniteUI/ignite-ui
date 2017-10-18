using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.FunnelChart
{
    [HtmlTargetElement(Constants.UnselectedSliceStyleTagHelper.ElementName,
         ParentTag = Constants.FunnelChartTagHelper.ElementName,
         TagStructure = TagStructure.WithoutEndTag)]
    public class UnselectedSliceStyleTagHelper : ShapeStyleModel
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

            context.Items.Get<FunnelChartTagHelper>().SelectedSliceStyle = this;
            output.SuppressOutput();
        }
    }
}
