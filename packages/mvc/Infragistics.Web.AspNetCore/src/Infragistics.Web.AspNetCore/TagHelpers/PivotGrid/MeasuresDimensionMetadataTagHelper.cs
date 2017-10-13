using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.MeasuresDimensionMetadataTagHelper.ElementName,
        ParentTag = Constants.CubeMetadataTagHelper.ElementName)]
    [RestrictChildren(Constants.MeasuresDimensionMetadataTagHelper.ElementName)]
    public class MeasuresDimensionMetadataTagHelper : MeasuresDimensionMetadata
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

            context.Items.Add<MeasuresDimensionMetadataTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<CubeMetadata>().MeasuresDimension = this;
            output.SuppressOutput();
        }
    }
}
