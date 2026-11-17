using Microsoft.AspNetCore.Razor.TagHelpers;
using Features = Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.GridFeaturesTagHelper.ElementName,
        ParentTag = Constants.GridOptionsTagHelper.ElementName)]
    [RestrictChildren(Features.Selection.Constants.SelectionTagHelper.ElementName,
        Features.Tooltips.Constants.TooltipsTagHelper.ElementName,
        Features.Resizing.Constants.ResizingTagHelper.ElementName)]
    public class GridFeaturesTagHelper : BaseTagHelper
    {
    }
}
