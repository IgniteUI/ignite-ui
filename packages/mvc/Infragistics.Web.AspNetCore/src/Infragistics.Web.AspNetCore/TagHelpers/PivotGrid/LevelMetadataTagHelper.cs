using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.LevelMetadataTagHelper.ElementName,
        ParentTag = Constants.LevelsMetadataTagHelper.ElementName, 
        TagStructure = TagStructure.WithoutEndTag)]
    public class LevelMetadataTagHelper : LevelMetadata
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

            context.Items.Get<HierarchyMetadataTagHelper>().Levels.Add(this);
            output.SuppressOutput();
        }
    }
}
