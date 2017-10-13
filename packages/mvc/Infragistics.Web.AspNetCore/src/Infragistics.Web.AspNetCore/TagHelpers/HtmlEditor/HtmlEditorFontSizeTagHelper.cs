using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.HtmlEditorFontSizeTagHelper.ElementName,
        ParentTag = Constants.HtmlEditorFontSizesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class HtmlEditorFontSizeTagHelper : HtmlEditorFontSizes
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

            context.Items.Get<TextToolbarSettingsTagHelper>().FontSizes.Add(this);
            output.SuppressOutput();
        }
    }
}
