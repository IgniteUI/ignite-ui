using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.CellMerging
{
    [HtmlTargetElement(Constants.CellMergingTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class CellMergingTagHelper : GridCellMerging
    {
        private string _cellsMerging;

        /// <summary>
        /// Event fired before a new merged cells group is created.
        ///     Function takes arguments evt and ui.
        ///     Use ui.row to get reference to the row the merged group starts in.
        ///     Use ui.rowIndex to get the index of the row the merged group starts in.
        ///     Use ui.rowKey to get the key of the row the merged group starts in.
        ///     Use ui.owner to get reference to igGridCellMerging.
        ///     Use ui.grid to get reference to the igGrid the igGridCellMerging are initialized for.
        ///     Use ui.value to get the cells value which is repeated and caused the merged group to be created.
        /// </summary>
        [HtmlAttributeName(Constants.CellMergingTagHelper.CellsMergingEventAttributeName)]
        public string CellsMerging
        {
            get
            {
                return _cellsMerging;
            }
            set
            {
                _cellsMerging = value;
                ClientEvents.Add(CellsMerging, _cellsMerging);
            }
        }

        private string _cellsMerged;

        /// <summary>
        /// Event fired after a new merged cells group is created.
        /// Function takes arguments evt and ui.
        ///     Use ui.row to get reference to the row the merged group starts in.
        ///     Use ui.rowIndex to get the index of the row the merged group starts in.
        ///     Use ui.rowKey to get the key of the row the merged group starts in.
        ///     Use ui.owner to get reference to igGridCellMerging.
        ///     Use ui.grid to get reference to the igGrid the igGridCellMerging are initialized for.
        ///     Use ui.value to get the cells value which is repeated and caused the merged group to be created.
        ///     Use ui.count to get the total count of cells that were merged.
        /// </summary>
        [HtmlAttributeName(Constants.CellMergingTagHelper.CellsMergedEventAttributeName)]
        public string CellsMerged
        {
            get
            {
                return _cellsMerged;
            }
            set
            {
                _cellsMerged = value;
                ClientEvents.Add(CellsMerged, _cellsMerged);
            }
        }

        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
