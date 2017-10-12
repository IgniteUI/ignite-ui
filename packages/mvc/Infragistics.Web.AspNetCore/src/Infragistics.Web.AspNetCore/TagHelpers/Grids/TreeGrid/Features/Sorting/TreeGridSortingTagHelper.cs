using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.TreeGrid.Features.Sorting
{
    [HtmlTargetElement(Constants.TreeGridSortingTagHelper.ElementName,
        ParentTag = Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Grid.Features.Sorting.Constants.SortingColumnSettingsTagHelper.ElementName)]
    public class TreeGridSortingTagHelper : TreeGridSorting
    {
        #region Event Mappings
        private string _columnSorting;

        /// <summary>
        /// Event fired before sorting is invoked for a certain column.
        /// Return false in order to cancel column sorting.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSorting.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.columnKey to get column key.
        /// Use ui.direction to get sorting direction.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ColumnSortingEventAttributeName)]
        public string ColumnSorting
        {
            get
            {
                return _columnSorting;
            }
            set
            {
                _columnSorting = value;
                ClientEvents.Add(GridSortingClientEvents.ColumnSorting, _columnSorting);
            }
        }

        private string _columnSorted;

        /// <summary>
        /// Event fired after the column has already been sorted and data - re-rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSorting.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.columnKey to get column key.
        /// Use ui.direction to get sorting direction.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ColumnSortingEventAttributeName)]
        public string ColumnSorted
        {
            get
            {
                return _columnSorted;
            }
            set
            {
                _columnSorted = value;
                ClientEvents.Add(GridSortingClientEvents.ColumnSorted, _columnSorted);
            }
        }

        private string _modalDialogOpening;

        /// <summary>
        /// Event fired before the modal dialog is opened.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ColumnSortingEventAttributeName)]
        public string ModalDialogOpening
        {
            get
            {
                return _modalDialogOpening;
            }
            set
            {
                _modalDialogOpening = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogOpening, _modalDialogOpening);
            }
        }

        private string _modalDialogOpened;

        /// <summary>
        /// Event fired after the modal dialog is already opened.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogOpenedEventAttributeName)]
        public string ModalDialogOpened
        {
            get
            {
                return _modalDialogOpened;
            }
            set
            {
                _modalDialogOpened = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogOpened, _modalDialogOpened);
            }
        }

        private string _modalDialogMoving;

        /// <summary>
        /// Event fired every time the modal dialog changes its position.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// Use ui.originalPosition to get the original position of the modal dialog div as { top, left } object, relative to the page.
        /// Use ui.position to get the current position of the modal dialog div as { top, left } object, relative to the page.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogMovingEventAttributeName)]
        public string ModalDialogMoving
        {
            get
            {
                return _modalDialogMoving;
            }
            set
            {
                _modalDialogMoving = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogMoving, _modalDialogMoving);
            }
        }

        private string _modalDialogClosing;

        /// <summary>
        /// Event fired before the modal dialog is closed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogClosingEventAttributeName)]
        public string ModalDialogClosing
        {
            get
            {
                return _modalDialogClosing;
            }
            set
            {
                _modalDialogClosing = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogClosing, _modalDialogClosing);
            }
        }

        private string _modalDialogClosed;

        /// <summary>
        /// Event fired after the modal dialog has been closed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogClosedEventAttributeName)]
        public string ModalDialogClosed
        {
            get
            {
                return _modalDialogClosed;
            }
            set
            {
                _modalDialogClosed = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogClosed, _modalDialogClosed);
            }
        }

        private string _modalDialogContentsRendering;

        /// <summary>
        /// Event fired before the contents of the modal dialog are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogContentsRenderingEventAttributeName)]
        public string ModalDialogContentsRendering
        {
            get
            {
                return _modalDialogContentsRendering;
            }
            set
            {
                _modalDialogContentsRendering = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogContentsRendering, _modalDialogContentsRendering);
            }
        }

        private string _modalDialogContentsRendered;

        /// <summary>
        /// Event fired after the contents of the modal dialog are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogContentsRenderedEventAttributeName)]
        public string ModalDialogContentsRendered
        {
            get
            {
                return _modalDialogContentsRendered;
            }
            set
            {
                _modalDialogContentsRendered = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogContentsRendered, _modalDialogContentsRendered);
            }
        }

        private string _modalDialogSortingChanged;

        /// <summary>
        /// Event fired when sorting of column is changed in modal dialog. Column should be sorted.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// Use ui.columnKey to get the column key.
        /// Use ui.isAsc to get whether column should be ascending or not. If true it should be ascending.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogSortingChangedEventAttributeName)]
        public string ModalDialogSortingChanged
        {
            get
            {
                return _modalDialogSortingChanged;
            }
            set
            {
                _modalDialogSortingChanged = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogSortingChanged, _modalDialogSortingChanged);
            }
        }

        private string _modalDialogButtonUnsortClick;

        /// <summary>
        /// Event fired when button to unsort column is clicked in modal dialog.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// Use ui.columnKey to get the column key.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogButtonUnsortClickEventAttributeName)]
        public string ModalDialogButtonUnsortClick
        {
            get
            {
                return _modalDialogButtonUnsortClick;
            }
            set
            {
                _modalDialogButtonUnsortClick = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogButtonUnsortClick, _modalDialogButtonUnsortClick);
            }
        }

        private string _modalDialogSortClick;

        /// <summary>
        /// Event fired when column(which is not sorted) is clicked to be sorted in modal dialog.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// Use ui.columnKey to get the column key.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogSortClickEventAttributeName)]
        public string ModalDialogSortClick
        {
            get
            {
                return _modalDialogSortClick;
            }
            set
            {
                _modalDialogSortClick = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogSortClick, _modalDialogSortClick);
            }
        }

        private string _modalDialogButtonApplyClick;

        /// <summary>
        /// Event fired when button Apply in modal dialog is clicked.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// Use ui.columnsToSort to get array of columns which should be sorted - array of objects of sort order - Asc/Desc and columnIdentifier.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogButtonApplyClickEventAttributeName)]
        public string ModalDialogButtonApplyClick
        {
            get
            {
                return _modalDialogButtonApplyClick;
            }
            set
            {
                _modalDialogButtonApplyClick = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogButtonApplyClick, _modalDialogButtonApplyClick);
            }
        }

        private string _modalDialogButtonResetClick;

        /// <summary>
        /// Event fired when the button to reset sorting is clicked. 
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridSorting widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.modalDialogElement to get a reference to the modal dialog element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Sorting.Constants.SortingTagHelper.ModalDialogButtonResetClickEventAttributeName)]
        public string ModalDialogButtonResetClick
        {
            get
            {
                return _modalDialogButtonResetClick;
            }
            set
            {
                _modalDialogButtonResetClick = value;
                ClientEvents.Add(GridSortingClientEvents.ModalDialogButtonResetClick, _modalDialogButtonResetClick);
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
            
            context.Items.Add<GridSorting>(this);
            await output.GetChildContentAsync();

            context.Items.Get<TreeGridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
