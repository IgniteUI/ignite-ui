using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.HtmlEditorFontNameTagHelper.ElementName,
        ParentTag = Constants.HtmlEditorFontNamesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class HtmlEditorFontNameTagHelper : HtmlEditorFontNames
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

            context.Items.Get<TextToolbarSettingsTagHelper>().FontFamilies.Add(this);
            output.SuppressOutput();
        }
    }
}
