using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.HtmlEditorFontFormatTagHelper.ElementName, 
        ParentTag = Constants.HtmlEditorFontFormatsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class HtmlEditorFontFormatTagHelper : HtmlEditorFontFormats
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

            context.Items.Get<TextToolbarSettingsTagHelper>().FormatsList.Add(this);
            output.SuppressOutput();
        }
    }
}
