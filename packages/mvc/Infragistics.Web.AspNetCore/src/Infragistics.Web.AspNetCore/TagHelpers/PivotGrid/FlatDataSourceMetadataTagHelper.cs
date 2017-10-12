using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.FlatDataSourceMetadataTagHelper.ElementName,
        ParentTag = Constants.FlatDataOptionsTagHelper.ElementName)]
    [RestrictChildren(Constants.CubeMetadataTagHelper.ElementName)]
    public class FlatDataSourceMetadataTagHelper : FlatDataSourceMetadata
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

            context.Items.Add<FlatDataSourceMetadataTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<FlatDataOptionsTagHelper>().Metadata = this;
            output.SuppressOutput();
        }
    }
}
