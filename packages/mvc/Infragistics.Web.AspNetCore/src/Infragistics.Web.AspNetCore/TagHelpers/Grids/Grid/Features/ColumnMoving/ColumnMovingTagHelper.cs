using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.ColumnMoving
{
    [HtmlTargetElement(Constants.ColumnMovingTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ColumnMovingTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnMovingColumnSettingsTagHelper.ElementName)]
    public class ColumnMovingTagHelper : GridColumnMoving
    {
        #region Event Mappings
        private string _columnDragStart;

        /// <summary>
        /// Event which is fired when a drag operation begins on a column header.
        /// Use args.columnKey to get the column key of the column being dragged.
        /// Use args.columnIndex to get the column index of the column being dragged.
        /// Use args.owner to get a reference to the widget.
        /// Use args.header to get a reference to the orginal th being dragged.
        /// Use args.helper to get a reference to cloned DOM element that's actually being dragged.
        /// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.ColumnDragStartEventAttributeName)]
        public string ColumnDragStart
        {
            get
            {
                return _columnDragStart;
            }
            set
            {
                _columnDragStart = value;
                ClientEvents.Add(GridColumnMovingClientEvents.ColumnDragStart, _columnDragStart);
            }
        }

        private string _columnDragEnd;

        /// <summary>
        /// Event which is fired when a drag operation ends on a column header.
        /// Use args.columnKey to get the column key of the column that was being dragged.
        /// Use args.columnIndex to get the column index of the column that was being dragged.
        /// Use args.owner to get a reference to the widget.
        /// Use args.header to get a reference to the orginal th that was being dragged.
        /// Use args.helper to get a reference to cloned DOM element that was actually being dragged.
        /// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.ColumnDragEndEventAttributeName)]
        public string ColumnDragEnd
        {
            get
            {
                return _columnDragEnd;
            }
            set
            {
                _columnDragEnd = value;
                ClientEvents.Add(GridColumnMovingClientEvents.ColumnDragEnd, _columnDragEnd);
            }
        }

        private string _columnDragCanceled;

        /// <summary>
		/// Event which is fired when a drag operation is canceled.
		///	Use args.columnKey to get the column key of the column that was being dragged.
		///	Use args.columnIndex to get the column index of the column that was being dragged.
		///	Use args.owner to get a reference to the widget.
		///	Use args.header to get a reference to the orginal th that was being dragged.
		///	Use args.helper to get a reference to cloned DOM element that was actually being dragged.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.ColumnDragCanceledEventAttributeName)]
        public string ColumnDragCanceled
        {
            get
            {
                return _columnDragCanceled;
            }
            set
            {
                _columnDragCanceled = value;
                ClientEvents.Add(GridColumnMovingClientEvents.ColumnDragCanceled, _columnDragCanceled);
            }
        }

        private string _columnMoving;

        /// <summary>
        /// Event which is fired when a column moving operation is initiated.
        /// Use args.columnKey to get the column key of the column that was being moved.
        /// Use args.columnIndex to get the column index of the column that was being moved.
        /// Use args.targetIndex to get the new column index of the column that was being moved.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.ColumnMovingEventAttributeName)]
        public string ColumnMoving
        {
            get
            {
                return _columnMoving;
            }
            set
            {
                _columnMoving = value;
                ClientEvents.Add(GridColumnMovingClientEvents.ColumnMoving, _columnMoving);
            }
        }

        private string _columnMoved;

        /// <summary>
		/// Event which is fired when a column moving operation completes.
		/// Use args.columnKey to get the column key of the column that was moved.
		/// Use args.oldIndex to get the previous column index of the column that was moved.
		/// Use args.newIndex to get the new column index of the column that was being moved.
		/// Use args.owner to get a reference to the widget.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.ColumnMovedEventAttributeName)]
        public string ColumnMoved
        {
            get
            {
                return _columnMoved;
            }
            set
            {
                _columnMoved = value;
                ClientEvents.Add(GridColumnMovingClientEvents.ColumnMoved, _columnMoved);
            }
        }

        private string _movingDialogOpening;

        /// <summary>
		/// Event fired before the moving dialog is opened.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialogElement to get a reference to the moving dialog element. This is a jQuery object.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogOpeningEventAttributeName)]
        public string MovingDialogOpening
        {
            get
            {
                return _movingDialogOpening;
            }
            set
            {
                _movingDialogOpening = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogOpening, _movingDialogOpening);
            }
        }

        private string _movingDialogOpened;

        /// <summary>
		/// Event fired after the column chooser is already opened.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialogElement to get a reference to the moving dialog element. This is a jQuery object.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogOpenedEventAttributeName)]
        public string MovingDialogOpened
        {
            get
            {
                return _movingDialogOpened;
            }
            set
            {
                _movingDialogOpened = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogOpened, _movingDialogOpened);
            }
        }

        private string _movingDialogDragged;

        /// <summary>
		/// Event fired every time the moving dialog changes its position.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialogElement to get a reference to the moving dialog element. This is a jQuery object.
		/// Use ui.originalPosition to get the original position of the moving dialog div as { top, left } object, relative to the page.
		/// Use ui.position to get the current position of the moving dialog div as { top, left } object, relative to the page.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogDraggedEventAttributeName)]
        public string MovingDialogDragged
        {
            get
            {
                return _movingDialogDragged;
            }
            set
            {
                _movingDialogDragged = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogDragged, _movingDialogDragged);
            }
        }

        private string _movingDialogClosing;

        /// <summary>
		/// Event fired before the moving dialog is closed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialogElement to get a reference to the moving dialog element. This is a jQuery object.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogClosingEventAttributeName)]
        public string MovingDialogClosing
        {
            get
            {
                return _movingDialogClosing;
            }
            set
            {
                _movingDialogClosing = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogClosing, _movingDialogClosing);
            }
        }

        private string _movingDialogClosed;

        /// <summary>
		/// Event fired after the moving dialog has been closed.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialogElement to get a reference to the moving dialog element. This is a jQuery object.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogClosedEventAttributeName)]
        public string MovingDialogClosed
        {
            get
            {
                return _movingDialogClosed;
            }
            set
            {
                _movingDialogClosed = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogClosed, _movingDialogClosed);
            }
        }

        private string _movingDialogContentsRendering;

        /// <summary>
		/// Event fired before the contents of the model dialog are rendered.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialog to get a reference to the Moving Dialog element. This is a jQuery object.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogContentsRenderingEventAttributeName)]
        public string MovingDialogContentsRendering
        {
            get
            {
                return _movingDialogContentsRendering;
            }
            set
            {
                _movingDialogContentsRendering = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogContentsRendering, _movingDialogContentsRendering);
            }
        }

        private string _movingDialogContentsRendered;

        /// <summary>
		/// Event fired after the contents of the model dialog are rendered.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialog to get a reference to the Moving Dialog element. This is a jQuery object.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogContentsRenderedEventAttributeName)]
        public string MovingDialogContentsRendered
        {
            get
            {
                return _movingDialogContentsRendered;
            }
            set
            {
                _movingDialogContentsRendered = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogContentsRendered, _movingDialogContentsRendered);
            }
        }

        private string _movingDialogMoveUpButtonPressed;

        /// <summary>
		/// Event fired when move up button is pressed in the moving dialog.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialog to get a reference to the Moving Dialog element. This is a jQuery object.
		/// Use ui.columnKey to get the column key of the column that was being moved.
		/// Use ui.columnIndex to get the column index of the column that was being moved.
		/// Use ui.targetIndex to get the new column index of the column that was being moved.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogMoveUpButtonPressedEventAttributeName)]
        public string MovingDialogMoveUpButtonPressed
        {
            get
            {
                return _movingDialogMoveUpButtonPressed;
            }
            set
            {
                _movingDialogMoveUpButtonPressed = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogMoveUpButtonPressed, _movingDialogMoveUpButtonPressed);
            }
        }

        private string _movingDialogMoveDownButtonPressed;

        /// <summary>
		/// Event fired when move down button is pressed in the moving dialog.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialog to get a reference to the Moving Dialog element. This is a jQuery object.
		/// Use ui.columnKey to get the column key of the column that was being moved.
		/// Use ui.columnIndex to get the column index of the column that was being moved.
		/// Use ui.targetIndex to get the new column index of the column that was being moved.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogMoveDownButtonPressedEventAttributeName)]
        public string MovingDialogMoveDownButtonPressed
        {
            get
            {
                return _movingDialogMoveDownButtonPressed;
            }
            set
            {
                _movingDialogMoveDownButtonPressed = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogMoveDownButtonPressed, _movingDialogMoveDownButtonPressed);
            }
        }

        private string _movingDialogDragColumnMoving;

        /// <summary>
		/// Event fired when column moving is initiated through dragging it in the moving dialog.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialog to get a reference to the Moving Dialog element. This is a jQuery object.
		/// Use ui.columnKey to get the column key of the column that was being moved.
		/// Use ui.columnIndex to get the column index of the column that was being moved.
		/// Use ui.targetIndex to get the new column index of the column that was being moved.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogDragColumnMovingEventAttributeName)]
        public string MovingDialogDragColumnMoving
        {
            get
            {
                return _movingDialogDragColumnMoving;
            }
            set
            {
                _movingDialogDragColumnMoving = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogDragColumnMoving, _movingDialogDragColumnMoving);
            }
        }

        private string _movingDialogDragColumnMoved;

        /// <summary>
		/// Event fired when column moving is completed through dragging it in the moving dialog.
		/// The handler function takes arguments evt and ui.
		/// Use ui.owner to get the reference to the igGridColumnMoving widget.
		/// Use ui.owner.grid to get the reference to the igGrid widget.
		/// Use ui.movingDialog to get a reference to the Moving Dialog element. This is a jQuery object.
		/// Use ui.columnKey to get the column key of the column that was being moved.
		/// Use ui.columnIndex to get the column index of the column that was being moved.
		/// Use ui.targetIndex to get the new column index of the column that was being moved.
		/// </summary>
        [HtmlAttributeName(Constants.ColumnMovingTagHelper.MovingDialogDragColumnMovedEventAttributeName)]
        public string MovingDialogDragColumnMoved
        {
            get
            {
                return _movingDialogDragColumnMoved;
            }
            set
            {
                _movingDialogDragColumnMoved = value;
                ClientEvents.Add(GridColumnMovingClientEvents.MovingDialogDragColumnMoved, _movingDialogDragColumnMoved);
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

            context.Items.Add<ColumnMovingTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
