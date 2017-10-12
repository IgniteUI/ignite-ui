using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Hiding
{
    [HtmlTargetElement(Constants.HidingTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName)]
    [HtmlTargetElement(Constants.HidingTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnHidingColumnSettingsTagHelper.ElementName)]
    public class HidingTagHelper : GridHiding
    {
        #region Evenet Mappings
        private string _columnHiding;

        /// <summary>
        /// Event fired before a hiding operation is executed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnIndex to get the hidden column index. Has a value only if the column's key is a number.
        /// Use ui.columnKey to get the hidden column key. Has a value only if the column's key is a string.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnHidingEventAttributeName)]
        public string ColumnHiding
        {
            get
            {
                return _columnHiding;
            }
            set
            {
                _columnHiding = value;
                ClientEvents.Add(GridHidingClientEvents.columnHiding, _columnHiding);
            }
        }

        private string _multiColumnHiding;

        /// <summary>
        /// Event fired before a hiding operation is executed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnKeys to get array of the hidden column keys.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.MultiColumnHidingEventAttributeName)]
        public string MultiColumnHiding
        {
            get
            {
                return _multiColumnHiding;
            }
            set
            {
                _multiColumnHiding = value;
                ClientEvents.Add(GridHidingClientEvents.multiColumnHiding, _multiColumnHiding);
            }
        }

        private string _columnHidden;

        /// <summary>
        /// Event fired after the hiding has been executed and results are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnIndex to get the hidden column index. Has a value only if the column's key is a number.
        /// Use ui.columnKey to get the hidden column key. Has a value only if the column's key is a string.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnHiddenEventAttributeName)]
        public string ColumnHidden
        {
            get
            {
                return _columnHidden;
            }
            set
            {
                _columnHidden = value;
                ClientEvents.Add(GridHidingClientEvents.columnHidden, _columnHidden);
            }
        }

        private string _columnShowing;

        /// <summary>
        /// Event fired before a showing operation is executed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnIndex to get the shown column index.
        /// Use ui.columnKey to get the shown column key.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnShowingEventAttributeName)]
        public string ColumnShowing
        {
            get
            {
                return _columnShowing;
            }
            set
            {
                _columnShowing = value;
                ClientEvents.Add(GridHidingClientEvents.columnShowing, _columnShowing);
            }
        }

        private string _columnShown;

        /// <summary>
        /// Event fired after the showing has been executed and results are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnIndex to get the shown column index.
        /// Use ui.columnKey to get the shown column key.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnShownEventAttributeName)]
        public string ColumnShown
        {
            get
            {
                return _columnShown;
            }
            set
            {
                _columnShown = value;
                ClientEvents.Add(GridHidingClientEvents.columnShown, _columnShown);
            }
        }

        private string _columnChooserOpening;

        /// <summary>
        /// Event fired before the column chooser is opened.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnChooserOpeningEventAttributeName)]
        public string ColumnChooserOpening
        {
            get
            {
                return _columnChooserOpening;
            }
            set
            {
                _columnChooserOpening = value;
                ClientEvents.Add(GridHidingClientEvents.columnChooserOpening, _columnChooserOpening);
            }
        }

        private string _columnChooserOpened;

        /// <summary>
        /// Event fired after the column chooser is already opened.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnChooserOpenedEventAttributeName)]
        public string ColumnChooserOpened
        {
            get
            {
                return _columnChooserOpened;
            }
            set
            {
                _columnChooserOpened = value;
                ClientEvents.Add(GridHidingClientEvents.columnChooserOpened, _columnChooserOpened);
            }
        }

        private string _columnChooserMoving;

        /// <summary>
        /// Event fired every time the column chooser changes its position.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// Use ui.originalPosition to get the original position of the column chooser div as { top, left } object, relative to the page.
        /// Use ui.position to get the current position of the column chooser div as { top, left } object, relative to the page.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnChooserMovingEventAttributeName)]
        public string ColumnChooserMoving
        {
            get
            {
                return _columnChooserMoving;
            }
            set
            {
                _columnChooserMoving = value;
                ClientEvents.Add(GridHidingClientEvents.columnChooserMoving, _columnChooserMoving);
            }
        }

        private string _columnChooserClosing;

        /// <summary>
        /// Event fired before the column chooser is closed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnChooserClosingEventAttributeName)]
        public string ColumnChooserClosing
        {
            get
            {
                return _columnChooserClosing;
            }
            set
            {
                _columnChooserClosing = value;
                ClientEvents.Add(GridHidingClientEvents.columnChooserClosing, _columnChooserClosing);
            }
        }

        private string _columnChooserClosed;

        /// <summary>
        /// Event fired after the column chooser has been closed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnChooserClosedEventAttributeName)]
        public string ColumnChooserClosed
        {
            get
            {
                return _columnChooserClosed;
            }
            set
            {
                _columnChooserClosed = value;
                ClientEvents.Add(GridHidingClientEvents.columnChooserClosed, _columnChooserClosed);
            }
        }

        private string _columnChooserContentsRendering;

        /// <summary>
        /// Event fired before the contents of the column chooser are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnChooserContentsRenderingEventAttributeName)]
        public string ColumnChooserContentsRendering
        {
            get
            {
                return _columnChooserContentsRendering;
            }
            set
            {
                _columnChooserContentsRendering = value;
                ClientEvents.Add(GridHidingClientEvents.columnChooserContentsRendering, _columnChooserContentsRendering);
            }
        }

        private string _columnChooserContentsRendered;

        /// <summary>
        /// Event fired after the contents of the column chooser are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnChooserContentsRenderedEventAttributeName)]
        public string ColumnChooserContentsRendered
        {
            get
            {
                return _columnChooserContentsRendered;
            }
            set
            {
                _columnChooserContentsRendered = value;
                ClientEvents.Add(GridHidingClientEvents.columnChooserContentsRendered, _columnChooserContentsRendered);
            }
        }

        private string _columnChooserButtonApplyClick;

        /// <summary>
        /// Event fired when button Apply in column chooser is clicked.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// Use ui.columnsToShow to get array of columns identifiers which should be shown.
        /// Use ui.columnsToHide to get array of columns identifiers which should be hidden.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnChooserButtonApplyClickEventAttributeName)]
        public string ColumnChooserButtonApplyClick
        {
            get
            {
                return _columnChooserButtonApplyClick;
            }
            set
            {
                _columnChooserButtonApplyClick = value;
                ClientEvents.Add(GridHidingClientEvents.columnChooserButtonApplyClick, _columnChooserButtonApplyClick);
            }
        }

        private string _columnChooserButtonResetClick;

        /// <summary>
        /// Event fired when button Reset in column chooser is clicked.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridHiding widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnChooserElement to get a reference to the Column Chooser element. This is a jQuery object.
        /// </summary>
        [HtmlAttributeName(Constants.HidingTagHelper.ColumnChooserButtonResetClickEventAttributeName)]
        public string ColumnChooserButtonResetClick
        {
            get
            {
                return _columnChooserButtonResetClick;
            }
            set
            {
                _columnChooserButtonResetClick = value;
                ClientEvents.Add(GridHidingClientEvents.columnChooserButtonResetClick, _columnChooserButtonResetClick);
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

            context.Items.Add<HidingTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
