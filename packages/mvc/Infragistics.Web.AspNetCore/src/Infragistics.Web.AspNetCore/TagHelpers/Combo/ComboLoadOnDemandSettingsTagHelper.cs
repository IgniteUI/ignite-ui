using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Combo
{
    [HtmlTargetElement(Constants.ComboLoadOnDemandSettingsTagHelper.ElementName,
        ParentTag = Constants.ComboTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.ComboLoadOnDemandSettingsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.ComboEditorOptionsTagHelpers.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ComboLoadOnDemandSettingsTagHelper: ComboLoadOnDemandSettings
    {
        public ComboLoadOnDemandSettingsTagHelper()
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

            context.Items.Get<ComboTagHelper>().LoadOnDemandSettings = this;
            output.SuppressOutput();
        }
    }
}
