using Infragistics.Web.Mvc.TagHelpers.Combo;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.ComboEditorOptionsTagHelpers.ElementName,
        ParentTag = Constants.UpdatingColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Combo.Constants.ComboGroupingTagHelper.ElementName,
        Combo.Constants.ComboInitialSelectedItemsSettingsTagHelper.ElementName,
        Combo.Constants.ComboLoadOnDemandSettingsTagHelper.ElementName,
        Combo.Constants.ComboMultiSelectionSettingsTagHelper.ElementName,
        Combo.Constants.ComboValidatorOptionsTagHelper.ElementName)]
    public class ComboEditorOptionsTagHelpers : ComboTagHelper
    {
        public ComboEditorOptionsTagHelpers(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
            this.CompactData = true;
        }

        /// <summary>
        /// Hiding property, since For is not supported for grid
        /// </summary>
        [HtmlAttributeNotBound]
        public new ModelExpression For { get; set; }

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

            context.Items.Add<ComboTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<UpdatingColumnSettingTagHelper>().ComboEditorOptions = this;
            output.SuppressOutput();
        }
    }
}
