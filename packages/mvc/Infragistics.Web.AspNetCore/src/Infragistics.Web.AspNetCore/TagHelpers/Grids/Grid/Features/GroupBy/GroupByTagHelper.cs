using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.GroupBy
{
    [HtmlTargetElement(Constants.GroupByTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName)]
    [RestrictChildren(Constants.GroupByColumnSettingsTagHelper.ElementName,
        Constants.GroupBySummariesTagHelper.ElementName,
        Constants.GroupBySummarySettingsTagHelper.ElementName,
        Constants.GroupByGropedRowTextTemplateTagHelper.ElementName)]
    public class GroupByTagHelper : GridGroupBy
    {

        #region Event Mappings
        private string _groupedColumnsChanging;

        /// <summary>
        /// Event which is fired when the grouped columns collection is about to change. This event is fired even when the OK button is clicked from the modal dialog (after the modalDialogButtonApplyClick event is fired).
        /// Use args.owner in order to access the groupby widget object.
        /// Use args.owner.grid to access the grid widget option.
        /// Use args.groupedColumns to get a reference to the current groupedColumns.
        /// Use args.newGroupedColumns to get an object of the new grouped columns that should be applied (it is set ONLY if called from modal dialog).
        /// Use args.key to get a reference to the current column's key that's being grouped (not set if called from modal dialog).
        /// Use args.layout to get a reference to the current layout object, if any (not set if called from modal dialog).
        /// Use args.grid to get a reference to the current child grid element, in case it's an hierarchical grid (not set if called from modal dialog).
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.GroupedColumnsChangingEventAttributeName)]
        public string GroupedColumnsChanging
        {
            get
            {
                return _groupedColumnsChanging;
            }
            set
            {
                _groupedColumnsChanging = value;
                ClientEvents.Add(GridGroupByClientEvents.GroupedColumnsChanging, _groupedColumnsChanging);
            }
        }

        private string _groupedColumnsChanged;

        /// <summary>
        /// event which is fired when the groupedColumns collection has changed. This event is fired also when group/ungroup from groupby modal dialog but key, layout and grid are not set.
        /// Use args.owner in order to access the groupby widget object.
        /// Use args.owner.grid to access the grid widget option.
        /// Use args.groupedColumns to get a reference to the current groupedColumns.
        /// Use args.key to get a reference to the current column's key that's being grouped.
        /// Use args.layout to get a reference to the current layout object, if any.
        /// Use args.grid to get a reference to the current child grid element, in case it's an hierarchical grid.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.GroupedColumnsChangedEventAttributeName)]
        public string GroupedColumnsChanged
        {
            get
            {
                return _groupedColumnsChanged;
            }
            set
            {
                _groupedColumnsChanged = value;
                ClientEvents.Add(GridGroupByClientEvents.GroupedColumnsChanged, _groupedColumnsChanged);
            }
        }

        private string _modalDialogMoving;

        /// <summary>
        /// Event fired every time the groupby dialog changes its position.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupBy widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// Use ui.originalPosition to get the original position of the groupby dialog div as { top, left } object, relative to the page.
        /// Use ui.position to get the current position of the groupby dialog div as { top, left } object, relative to the page.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogMovingEventAttributeName)]
        public string ModalDialogMoving
        {
            get
            {
                return _modalDialogMoving;
            }
            set
            {
                _modalDialogMoving = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogMoving, _modalDialogMoving);
            }
        }

        private string _modalDialogClosing;

        /// <summary>
        /// Event fired before the modal dialog is closed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupBy widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogClosingEventAttributeName)]
        public string ModalDialogClosing
        {
            get
            {
                return _modalDialogClosing;
            }
            set
            {
                _modalDialogClosing = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogClosing, _modalDialogClosing);
            }
        }

        private string _modalDialogClosed;

        /// <summary>
        /// Event fired after the modal dialog has been closed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupBy widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogClosedEventAttributeName)]
        public string ModalDialogClosed
        {
            get
            {
                return _modalDialogClosed;
            }
            set
            {
                _modalDialogClosed = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogClosed, _modalDialogClosed);
            }
        }

        private string _modalDialogOpening;

        /// <summary>
        /// Event fired before the modal dialog is opened.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupBy widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogOpeningEventAttributeName)]
        public string ModalDialogOpening
        {
            get
            {
                return _modalDialogOpening;
            }
            set
            {
                _modalDialogOpening = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogOpening, _modalDialogOpening);
            }
        }

        private string _modalDialogOpened;

        /// <summary>
        /// Event fired after the modal dialog is already opened.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupBy widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogOpenedEventAttributeName)]
        public string ModalDialogOpened
        {
            get
            {
                return _modalDialogOpened;
            }
            set
            {
                _modalDialogOpened = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogOpened, _modalDialogOpened);
            }
        }

        private string _modalDialogContentsRendering;

        /// <summary>
        /// Event fired before the contents of the modal dialog are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupby widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogContentsRenderingEventAttributeName)]
        public string ModalDialogContentsRendering
        {
            get
            {
                return _modalDialogContentsRendering;
            }
            set
            {
                _modalDialogContentsRendering = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogContentsRendering, _modalDialogContentsRendering);
            }
        }

        private string _modalDialogContentsRendered;

        /// <summary>
        /// Event fired after the contents of the modal dialog are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupBy widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogContentsRenderedEventAttributeName)]
        public string ModalDialogContentsRendered
        {
            get
            {
                return _modalDialogContentsRendered;
            }
            set
            {
                _modalDialogContentsRendered = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogContentsRendered, _modalDialogContentsRendered);
            }
        }

        private string _modalDialogButtonApplyClick;

        /// <summary>
        /// Event fired when the button is Apply is clicked.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupby widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// Use ui.groupedColumns to get the array of grouped columns.
        /// Use ui.groupedColumnLayouts to get array of column layouts.
        /// Use ui.sortingExpr to get array of sorted columns.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogButtonApplyClickEventAttributeName)]
        public string ModalDialogButtonApplyClick
        {
            get
            {
                return _modalDialogButtonApplyClick;
            }
            set
            {
                _modalDialogButtonApplyClick = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogButtonApplyClick, _modalDialogButtonApplyClick);
            }
        }

        private string _modalDialogButtonResetClick;

        /// <summary>
        /// Event fired when reset button is clicked.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupby widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogButtonResetClickEventAttributeName)]
        public string ModalDialogButtonResetClick
        {
            get
            {
                return _modalDialogButtonResetClick;
            }
            set
            {
                _modalDialogButtonResetClick = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogButtonResetClick, _modalDialogButtonResetClick);
            }
        }

        private string _modalDialogGroupingColumn;

        /// <summary>
        /// Event fired when column in modal dialog is clicked to be grouped.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupby widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.key to get the key of the column to be grouped.
        /// Use ui.layout to get the layout of the columns.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogGroupingColumnEventAttributeName)]
        public string ModalDialogGroupingColumn
        {
            get
            {
                return _modalDialogGroupingColumn;
            }
            set
            {
                _modalDialogGroupingColumn = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogGroupingColumn, _modalDialogGroupingColumn);
            }
        }

        private string _modalDialogGroupColumn;

        /// <summary>
        /// Event fired when column in modal dialog is clicked to be grouped.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupby widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.key to get the key of the column to be grouped.
        /// Use args.groupedColumns to get a reference to the current groupedColumns.
        /// Use ui.layout to get the layout of the columns.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogGroupColumnEventAttributeName)]
        public string ModalDialogGroupColumn
        {
            get
            {
                return _modalDialogGroupColumn;
            }
            set
            {
                _modalDialogGroupColumn = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogGroupColumn, _modalDialogGroupColumn);
            }
        }

        private string _modalDialogUngroupingColumn;

        /// <summary>
        /// Event fired when column in modal dialog is clicked to be ungrouped.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupby widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.key to get the key of the column to be grouped.
        /// Use ui.layout to get the layout of the columns.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogUngroupingColumnEventAttributeName)]
        public string ModalDialogUngroupingColumn
        {
            get
            {
                return _modalDialogUngroupingColumn;
            }
            set
            {
                _modalDialogUngroupingColumn = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogUngroupingColumn, _modalDialogUngroupingColumn);
            }
        }

        private string _modalDialogUngroupColumn;

        /// <summary>
        /// Event fired when column in modal dialog is clicked to be ungrouped.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupby widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use args.groupedColumns to get a reference to the current groupedColumns.
        /// Use ui.key to get the key of the column to be grouped.
        /// Use ui.layout to get the layout of the columns.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogUngroupColumnEventAttributeName)]
        public string ModalDialogUngroupColumn
        {
            get
            {
                return _modalDialogUngroupColumn;
            }
            set
            {
                _modalDialogUngroupColumn = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogUngroupColumn, _modalDialogUngroupColumn);
            }
        }

        private string _modalDialogSortGroupedColumn;

        /// <summary>
        /// Event fired when column in modal dialog is clicked to be ungrouped.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridGroupby widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.key to get the key of the column to be grouped.
        /// Use ui.layout to get the layout of the columns.
        /// Use ui.isAsc to get whether column should be sorted ascending or descending.
        /// </summary>
        [HtmlAttributeName(Constants.GroupByTagHelper.ModalDialogSortGroupedColumnEventAttributeName)]
        public string ModalDialogSortGroupedColumn
        {
            get
            {
                return _modalDialogSortGroupedColumn;
            }
            set
            {
                _modalDialogSortGroupedColumn = value;
                ClientEvents.Add(GridGroupByClientEvents.ModalDialogSortGroupedColumn, _modalDialogSortGroupedColumn);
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

            context.Items.Add<GroupByTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
