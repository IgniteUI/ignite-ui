using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using GridFeatures = Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(GridFeatures.Selection.Constants.SelectionTagHelper.ElementName,
        ParentTag = Constants.GridFeaturesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class SelectionTagHelper : GridFeatures.Selection.SelectionTagHelper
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

            context.Items.Get<GridOptionsTagHelper>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
