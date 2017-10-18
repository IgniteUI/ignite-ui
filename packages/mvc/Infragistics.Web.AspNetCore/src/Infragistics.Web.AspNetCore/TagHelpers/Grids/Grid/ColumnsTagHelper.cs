using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid
{
    [HtmlTargetElement(Constants.ColumnsTagHelper.ElementName,
        ParentTag = Constants.GridTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ColumnsTagHelper.ElementName,
        ParentTag = Constants.ColumnLayoutTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ColumnsTagHelper.ElementName,
        ParentTag = TreeGrid.Constants.TreeGridTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnTagHelper.ElementName)]
    public class ColumnsTagHelper : BaseTagHelper
    {
    }
}
