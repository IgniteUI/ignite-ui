using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.TextToolbarSettingsTagHelper.ElementName,
        ParentTag = Constants.ToolbarSettingsTagHelper.ElementName)]
    [RestrictChildren(Constants.HtmlEditorFontFormatsTagHelper.ElementName)]
    public class TextToolbarSettingsTagHelper : ToolbarTextModel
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

            context.Items.Add<TextToolbarSettingsTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<HtmlEditorTagHelper>().ToolbarSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
