using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features
{
    [HtmlTargetElement(Constants.FeaturesTagHelper.ElementName,
        ParentTag = Grid.Constants.GridTagHelper.ElementName)]
    [HtmlTargetElement(Constants.FeaturesTagHelper.ElementName,
        ParentTag = Grid.Constants.ColumnLayoutTagHelper.ElementName)]
    [RestrictChildren(AppendRowsOnDemand.Constants.AppendRowsOnDemandTagHelper.ElementName,
        CellMerging.Constants.CellMergingTagHelper.ElementName,
        ColumnFixing.Constants.ColumnFixingTagHelper.ElementName,
        ColumnMoving.Constants.ColumnMovingTagHelper.ElementName,
        Filtering.Constants.FilteringTagHelper.ElementName,
        GroupBy.Constants.GroupByTagHelper.ElementName,
        Hiding.Constants.HidingTagHelper.ElementName,
        MultiColumnHeaders.Constants.MultiColumnHeadersTagHelper.ElementName,
        Paging.Constants.PagingTagHelper.ElementName,
        Resizing.Constants.ResizingTagHelper.ElementName,
        Responsive.Constants.ResponsiveTagHelper.ElementName,
        RowSelectors.Constants.GridRowSelectorsTagHelper.ElementName,
        Selection.Constants.SelectionTagHelper.ElementName,
        Sorting.Constants.SortingTagHelper.ElementName,
        Summaries.Constants.SummariesTagHelper.ElementName,
        Tooltips.Constants.TooltipsTagHelper.ElementName,
        Updating.Constants.UpdatingTagHelper.ElementName)]
    public class FeaturesTagHelper : BaseTagHelper
    {
    }
}
