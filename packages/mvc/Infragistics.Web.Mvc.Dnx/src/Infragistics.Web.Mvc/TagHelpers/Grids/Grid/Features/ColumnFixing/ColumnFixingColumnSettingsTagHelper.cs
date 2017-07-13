using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.ColumnFixing
{
    [HtmlTargetElement(Constants.ColumnFixingColumnSettingsTagHelper.ElementName,
        ParentTag = Constants.ColumnFixingTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnFixingColumnSettingTagHelper.ElementName)]
    public class ColumnFixingColumnSettingsTagHelper : BaseTagHelper
    {
    }
}
