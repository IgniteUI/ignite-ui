using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.CubeMetadataTagHelper.ElementName,
        ParentTag = Constants.FlatDataSourceMetadataTagHelper.ElementName)]
    [RestrictChildren(Constants.MeasuresDimensionMetadataTagHelper.ElementName, 
        Constants.DimensionsMetadataTagHelper.ElementName)]
    public class CubeMetadataTagHelper : CubeMetadata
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

            context.Items.Add<CubeMetadataTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<FlatDataSourceMetadataTagHelper>().Cube = this;
            output.SuppressOutput();
        }
    }
}
