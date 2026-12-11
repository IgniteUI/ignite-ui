using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.UpdatingColumnSettingsTagHelper.ElementName,
        ParentTag = Constants.UpdatingTagHelper.ElementName)]
    [HtmlTargetElement(Constants.UpdatingColumnSettingsTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Updating.Constants.TreeGridUpdatingTagHelper.ElementName)]
    [RestrictChildren(Constants.UpdatingColumnSettingTagHelper.ElementName)]
    public class UpdatingColumnSettingsTagHelper: BaseTagHelper
    {
    }
}
