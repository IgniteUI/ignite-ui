using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.HierarchyMetadataTagHelper.ElementName,
        ParentTag = Constants.HierarchiesMetadataTagHelper.ElementName)]
    [RestrictChildren(Constants.LevelsMetadataTagHelper.ElementName)]
    public class HierarchyMetadataTagHelper : HierarchyMetadata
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

            context.Items.Add<HierarchyMetadataTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<DimensionMetadataTagHelper>().Hierarchies.Add(this);
            output.SuppressOutput();
        }
    }
}
