using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Resizing
{
    [HtmlTargetElement(Constants.ResizingTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ResizingTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Constants.ResizingColumnSettingsTagHelper.ElementName)]
    public class ResizingTagHelper : GridResizing
    {
        #region Event Mappings
        private string _columnResizing;

        /// <summary>
        /// Event fired before a resizing operation is executed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridResizing widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnIndex to get the resized column index.
        /// Use ui.columnKey to get the resized column key.
        /// Use ui.desiredWidth to get the desired width(before min/max coercion) for the resized column.
        /// </summary>
        [HtmlAttributeName(Constants.ResizingTagHelper.ColumnResizingEventAttributeName)]
        public string ColumnResizing
        {
            get
            {
                return _columnResizing;
            }
            set
            {
                _columnResizing = value;
                ClientEvents.Add(GridResizingClientEvents.ColumnResizing, _columnResizing);
            }
        }

        private string _columnResized;

        /// <summary> 
        /// Event fired after the resizing has been executed and results are rendered. 
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridResizing widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnIndex to get the resized column index.
        /// Use ui.columnKey to get the resized column key.
        /// Use ui.originalWidth to get the original column width.
        /// Use ui.newWidth to get the final column width after resizing.
        /// </summary>
        [HtmlAttributeName(Constants.ResizingTagHelper.ColumnResizedEventAttributeName)]
        public string ColumnResized
        {
            get
            {
                return _columnResized;
            }
            set
            {
                _columnResized = value;
                ClientEvents.Add(GridResizingClientEvents.ColumnResized, _columnResized);
            }
        }
        #endregion

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Add<ResizingTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
