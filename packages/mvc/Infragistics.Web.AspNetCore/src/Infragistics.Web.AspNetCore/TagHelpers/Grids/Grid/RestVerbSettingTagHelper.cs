using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid
{

    [HtmlTargetElement(Constants.RestVerbSettingTagHelper.CreateElementName, 
        ParentTag = Constants.RestSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RestVerbSettingTagHelper.RemoveElementName,
        ParentTag = Constants.RestSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RestVerbSettingTagHelper.UpdateElementName,
        ParentTag = Constants.RestSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class RestVerbSettingTagHelper : RestVerbSetting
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

            var parent = context.Items.Get<RestSettingsTagHelper>();

            if (output.TagName == Constants.RestVerbSettingTagHelper.CreateElementName)
            {
                parent.Create = this;
            }

            if (output.TagName == Constants.RestVerbSettingTagHelper.RemoveElementName)
            {
                parent.Remove = this;
            }

            if (output.TagName == Constants.RestVerbSettingTagHelper.UpdateElementName)
            {
                parent.Update = this;
            }

            output.SuppressOutput();
        }
    }
}
