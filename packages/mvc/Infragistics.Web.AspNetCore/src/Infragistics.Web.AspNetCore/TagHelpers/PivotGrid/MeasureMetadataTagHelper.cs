using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.MeasureMetadataTagHelper.ElementName,
        ParentTag = Constants.MeasuresMetadataTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class MeasureMetadataTagHelper : MeasureMetadata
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

            context.Items.Get<MeasuresDimensionMetadataTagHelper>().Measures.Add(this);
            output.SuppressOutput();
        }
    }
}
