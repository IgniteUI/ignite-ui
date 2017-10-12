using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.FormattingToolbarSettingsTagHelper.ElementName,
        ParentTag = Constants.ToolbarSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class FormattingToolbarSettingsTagHelper : ToolbarFormattingModel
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

            context.Items.Get<HtmlEditorTagHelper>().ToolbarSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
