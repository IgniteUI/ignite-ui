using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;
using GridFeatures = Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(GridFeatures.Resizing.Constants.ResizingTagHelper.ElementName,
       ParentTag = Constants.GridFeaturesTagHelper.ElementName)]
    [RestrictChildren(GridFeatures.Resizing.Constants.ResizingColumnSettingsTagHelper.ElementName)]
    public class ResizingTagHelper : GridFeatures.Resizing.ResizingTagHelper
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

            context.Items.Add<ResizingTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridOptionsTagHelper>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
