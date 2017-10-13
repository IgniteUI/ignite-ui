using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.LevelSortDirectionTagHelper.ElementName,
        ParentTag = Constants.LevelSortDirectionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class LevelSortDirectionTagHelper : LevelSortDirection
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

            context.Items.Get<PivotGridTagHelper>().LevelSortDirections.Add(this);
            output.SuppressOutput();
        }
    }
}
