using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid
{
    [HtmlTargetElement(Constants.ColumnsGroupTagHelper.ElementName, 
        ParentTag = Constants.ColumnTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnTagHelper.ElementName)]
    public class ColumnsGroupTagHelper : BaseTagHelper
    {
    }
}
