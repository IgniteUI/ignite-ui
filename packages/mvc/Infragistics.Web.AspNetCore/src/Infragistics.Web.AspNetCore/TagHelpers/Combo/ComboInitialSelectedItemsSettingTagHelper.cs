using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Combo
{
    [HtmlTargetElement(Constants.ComboInitialSelectedItemsSettingTagHelper.ElementName,
        ParentTag = Constants.ComboInitialSelectedItemsSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ComboInitialSelectedItemsSettingTagHelper : ComboInitialSelectedItemsSettings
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

            context.Items.Get<ComboTagHelper>().InitialSelectedItemsSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
