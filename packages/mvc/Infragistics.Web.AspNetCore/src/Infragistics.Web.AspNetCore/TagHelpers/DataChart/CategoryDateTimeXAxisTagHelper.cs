using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.DataChart
{
    [HtmlTargetElement(Constants.CategoryDateTimeXAxisTagHelper.ElementName,
        ParentTag = Constants.DataChartAxesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class CategoryDateTimeXAxisTagHelper : CategoryDateTimeXAxisModel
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

            context.Items.Get<DataChartTagHelper>().Axes.Add(this);
            output.SuppressOutput();
        }
    }
}
