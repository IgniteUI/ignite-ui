using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.BulletGraph
{
    [HtmlTargetElement(Constants.BulletGraphRangeTagHelper.ElementName, 
        ParentTag = Constants.BulletGraphRangesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class BulletGraphRangeTagHelper : LinearGraphRangeModel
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

            context.Items.Get<BulletGraphTagHelper>().Ranges.Add(this);
            output.SuppressOutput();
        }
    }
}
