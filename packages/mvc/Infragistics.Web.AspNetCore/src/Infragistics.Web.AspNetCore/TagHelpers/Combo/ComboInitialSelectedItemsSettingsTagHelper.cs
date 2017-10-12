using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Combo
{
    /// <summary>
    /// Placeholder class just for intellisence purposes
    /// </summary>
    [HtmlTargetElement(Constants.ComboInitialSelectedItemsSettingsTagHelper.ElementName,
        ParentTag = Constants.ComboTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ComboInitialSelectedItemsSettingsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.ComboEditorOptionsTagHelpers.ElementName)]
    [RestrictChildren(Constants.ComboInitialSelectedItemsSettingTagHelper.ElementName)]
    public class ComboInitialSelectedItemsSettingsTagHelper: BaseTagHelper
    {
    }
}
