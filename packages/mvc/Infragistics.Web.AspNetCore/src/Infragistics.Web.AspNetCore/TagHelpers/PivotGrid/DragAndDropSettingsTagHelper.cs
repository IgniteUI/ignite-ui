using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.DragAndDropSettingsTagHelper.ElementName,
        ParentTag = Constants.PivotGridTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.DragAndDropSettingsTagHelper.ElementName,
        ParentTag = PivotView.Constants.PivotViewTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.DragAndDropSettingsTagHelper.ElementName,
        ParentTag = PivotDataSelector.Constants.PivotDataSelectorTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.DragAndDropSettingsTagHelper.ElementName,
        ParentTag = PivotView.Constants.PivotViewTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class DragAndDropSettingsTagHelper : PivotDragAndDropSettings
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

            context.Items.Get<IPivotTagHelper>().DragAndDropSettings = this;
        }
    }
}
