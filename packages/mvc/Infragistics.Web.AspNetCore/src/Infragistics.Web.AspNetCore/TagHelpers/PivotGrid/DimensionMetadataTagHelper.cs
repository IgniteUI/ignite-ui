using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.DimensionMetadataTagHelper.ElementName, 
        ParentTag = Constants.DimensionsMetadataTagHelper.ElementName)]
    [RestrictChildren(Constants.HierarchiesMetadataTagHelper.ElementName)]
    public class DimensionMetadataTagHelper : DimensionMetadata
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

            context.Items.Add<DimensionMetadataTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<CubeMetadataTagHelper>().Dimensions.Add(this);
            output.SuppressOutput();
        }
    }
}
