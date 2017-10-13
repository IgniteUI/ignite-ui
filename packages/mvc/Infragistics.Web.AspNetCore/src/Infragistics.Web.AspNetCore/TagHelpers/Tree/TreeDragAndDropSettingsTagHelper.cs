using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Tree
{
    [HtmlTargetElement(Constants.TreeDragAndDropSettingsTagHelper.ElementName, 
        ParentTag = Constants.TreeTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class TreeDragAndDropSettingsTagHelper : TreeDragAndDropSettings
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

            context.Items.Get<TreeTagHelper>().DragAndDropSettings = this;
            output.SuppressOutput();
        }
    }
}
