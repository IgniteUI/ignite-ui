using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.TreeGrid.Features
{
    [HtmlTargetElement(Constants.TreeGridFeaturesTagHelper.ElementName,
        ParentTag = TreeGrid.Constants.TreeGridTagHelper.ElementName)]
    [RestrictChildren(Grid.Features.ColumnMoving.Constants.ColumnMovingTagHelper.ElementName,
        Filtering.Constants.TreeGridFilteringTagHelper.ElementName,
        Paging.Constants.TreeGridPagingTagHelper.ElementName,
        Grid.Features.Resizing.Constants.ResizingTagHelper.ElementName,
        RowSelectors.Constants.TreeGridRowSelectorsTagHelper.ElementName,
        Grid.Features.Selection.Constants.SelectionTagHelper.ElementName,
        Sorting.Constants.TreeGridSortingTagHelper.ElementName,
        Updating.Constants.TreeGridUpdatingTagHelper.ElementName,
        Grid.Features.Tooltips.Constants.TooltipsTagHelper.ElementName,
        Grid.Features.Hiding.Constants.HidingTagHelper.ElementName,
        Grid.Features.ColumnFixing.Constants.ColumnFixingTagHelper.ElementName,
        Grid.Features.MultiColumnHeaders.Constants.MultiColumnHeadersTagHelper.ElementName,
        Grid.Features.Responsive.Constants.ResponsiveTagHelper.ElementName)]
    public class TreeGridFeaturesTagHelper : BaseTagHelper
    {
    }
}