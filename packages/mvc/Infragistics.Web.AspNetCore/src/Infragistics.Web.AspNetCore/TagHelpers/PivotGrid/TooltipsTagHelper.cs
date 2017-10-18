using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;
using GridFeatures = Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(GridFeatures.Tooltips.Constants.TooltipsTagHelper.ElementName,
        ParentTag = Constants.GridFeaturesTagHelper.ElementName)]
    [RestrictChildren(GridFeatures.Tooltips.Constants.TooltipsColumnSettings.ElementName)]
    public class TooltipsTagHelper : GridFeatures.Tooltips.TooltipsTagHelper
    {
        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Add<TooltipsTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridOptionsTagHelper>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
