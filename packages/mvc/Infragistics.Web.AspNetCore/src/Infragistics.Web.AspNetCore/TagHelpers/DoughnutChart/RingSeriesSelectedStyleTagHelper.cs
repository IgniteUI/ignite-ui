using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.DoughnutChart
{
    [HtmlTargetElement(Constants.RingSeriesSelectedStyleTagHelper.ElementName,
        ParentTag = Constants.RingSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RingSeriesSelectedStyleTagHelper.ElementName,
        ParentTag = Constants.HierarchicalRingSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class RingSeriesSelectedStyleTagHelper : ShapeStyleModel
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

            context.Items.Get<RingSeriesBaseModel>().SelectedStyle = this;
            output.SuppressOutput();
        }
    }
}
