using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Hiding
{
    [HtmlTargetElement(Constants.ColumnHidingColumnSettingsTagHelper.ElementName,
        ParentTag = Constants.HidingTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnHidingColumnSettingTagHelper.ElementName)]
    public class ColumnHidingColumnSettingsTagHelper : BaseTagHelper
    {
    }
}
