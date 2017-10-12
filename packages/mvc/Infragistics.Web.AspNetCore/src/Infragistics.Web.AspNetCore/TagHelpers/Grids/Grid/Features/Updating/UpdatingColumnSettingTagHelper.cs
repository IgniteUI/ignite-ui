using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.UpdatingColumnSettingTagHelper.ElementName,
        ParentTag = Constants.UpdatingColumnSettingsTagHelper.ElementName)]
    [RestrictChildren(Constants.TextEditorOptionsTagHelper.ElementName,
        Constants.CheckBoxEditorOptionsTagHelper.ElementName,
        Constants.ComboEditorOptionsTagHelpers.ElementName,
        Constants.DateEditorOptionsTagHelper.ElementName,
        Constants.NumericEditorOptionsTagHelper.ElementName,
        Constants.RatingEditorOptionsTagHelper.ElementName,
        Constants.MaskEditorOptionsTagHelper.ElementName)]
    public class UpdatingColumnSettingTagHelper : ColumnUpdatingSetting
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

            context.Items.Add<UpdatingColumnSettingTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridUpdating>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
