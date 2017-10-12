using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilteringDefaultExpressionTagHelpr.ElementName,
        ParentTag = Constants.FilteringDefaultExpressionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class FilteringDefaultExpressionTagHelper : DefaultFilterExpression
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

            context.Items.Get<FilteringColumnSettingTagHelper>().DefaultExpressions.Add(this);
            output.SuppressOutput();
        }
    }
}
