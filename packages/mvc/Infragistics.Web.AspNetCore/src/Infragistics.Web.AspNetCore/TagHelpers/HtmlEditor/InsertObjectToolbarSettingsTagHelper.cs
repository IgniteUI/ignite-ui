using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.InsertObjectToolbarSettingsTagHelper.ElementName,
        ParentTag = Constants.ToolbarSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class InsertObjectToolbarSettingsTagHelper : ToolbarInsertObjectModel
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
