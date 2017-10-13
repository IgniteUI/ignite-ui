namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{

    /// <summary>
    /// Interface to achieve kind of multiple inheritance for TagHelpers having the same children Tag Helpers
    /// in order words all Tag Helpers sharing the same properties which are of non primitive type get their parent by calling
    /// contex.Items.Get&tl;IPivotTagHelper&gt;();
    /// </summary>
    internal interface IPivotTagHelper
    {
        DataSourceOptions DataSourceOptions { get; set; }

        PivotDragAndDropSettings DragAndDropSettings { get; set; }
    }
}