using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Combo
{
    /// <summary>
    /// Class processing multi selection settings for Combo TagHelper.
    /// </summary>
    [HtmlTargetElement(Constants.ComboMultiSelectionSettingsTagHelper.ElementName,
        ParentTag = Constants.ComboTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.ComboMultiSelectionSettingsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.ComboEditorOptionsTagHelpers.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ComboMultiSelectionSettingsTagHelper : ComboMultiSelectionSettings
    {
        public ComboMultiSelectionSettingsTagHelper()
        {
            this.Enabled = true;
        }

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

            context.Items.Get<ComboTagHelper>().MultiSelectionSettings = this;
            output.SuppressOutput();
        }
    }
}
