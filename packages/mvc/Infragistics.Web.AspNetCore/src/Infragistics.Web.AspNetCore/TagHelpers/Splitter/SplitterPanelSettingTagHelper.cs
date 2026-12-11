using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Splitter
{
    [HtmlTargetElement(Constants.SplitterPanelSettingTagHelper.ElementName, 
        ParentTag = Constants.SplitterPanelSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class SplitterPanelSettingTagHelper : SplitterPanelSettings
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

            context.Items.Get<SplitterTagHelper>().SplitterPanelSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
