using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid
{
    [HtmlTargetElement(Constants.ColumnLayoutsTagHelper.ElementName, 
        ParentTag = Constants.GridTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ColumnLayoutsTagHelper.ElementName,
        ParentTag = Constants.ColumnLayoutTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnLayoutTagHelper.ElementName)]
    public class ColumnLayoutsTagHelper : BaseTagHelper
    {
    }
}
