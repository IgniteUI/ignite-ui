using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.ColumnMoving
{
    [HtmlTargetElement(Constants.ColumnMovingColumnSettingsTagHelper.ElementName,
        ParentTag = Constants.ColumnMovingTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnMovingColumnSettingTagHelper.ElementName)]
    public class ColumnMovingColumnSettingsTagHelper : BaseTagHelper
    {
    }
}
