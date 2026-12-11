using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.LinearGauge
{
    [HtmlTargetElement(Constants.LinearGraphRangeTagHelper.ElementName,
        ParentTag = Constants.LinearGraphRangesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class LinearGraphRangeTagHelper : LinearGraphRangeModel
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

            context.Items.Get<LinearGuageTagHelper>().Ranges.Add(this);
            output.SuppressOutput();
        }
    }
}
