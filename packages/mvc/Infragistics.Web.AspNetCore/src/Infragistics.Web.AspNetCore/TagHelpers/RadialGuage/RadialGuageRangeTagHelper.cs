using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.RadialGuage
{
    [HtmlTargetElement(Constants.RadialGuageRangeTagHelper.ElementName, 
        ParentTag = Constants.RadialGuageRangesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class RadialGuageRangeTagHelper : RangeModel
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

            context.Items.Get<RadialGuageTagHelper>().Ranges.Add(this);
            output.SuppressOutput();
        }
    }
}
