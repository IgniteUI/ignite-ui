using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Selection
{
    [HtmlTargetElement(Constants.SelectionTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.SelectionTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Constants.TreeGridFeaturesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class SelectionTagHelper : GridSelection
    {
        #region Event Mappings
        private string _rowSelectionChanging;

        /// <summary>
        /// Event fired before row(s) are about to be selected (cancellable).
        /// Return false in order to cancel selection changing.         
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSelection.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.row.element to get reference to row DOM element.
        /// Use ui.row.index to get row index.
        /// Use ui.selectedRows to get reference to rows object array.
        /// ui.manual - returns true if internal trigger.
        /// </summary>
        [HtmlAttributeName(Constants.SelectionTagHelper.RowSelectionChangingEventAttributeName)]
        public string RowSelectionChanging
        {
            get
            {
                return _rowSelectionChanging;
            }
            set
            {
                _rowSelectionChanging = value;
                ClientEvents.Add(GridSelectionClientEvents.RowSelectionChanging, _rowSelectionChanging);
            }
        }

        private string _rowSelectionChanged;

        /// <summary>
        /// Event fired after row(s) are selected.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSelection.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.row.element to get reference to row DOM element.
        /// Use ui.row.index to get row index.
        /// Use ui.selectedRows to get reference to rows object array.
        /// ui.manual - returns true if internal trigger.
        /// </summary>
        [HtmlAttributeName(Constants.SelectionTagHelper.RowSelectionChangedEventAttributeName)]
        public string RowSelectionChanged
        {
            get
            {
                return _rowSelectionChanged;
            }
            set
            {
                _rowSelectionChanged = value;
                ClientEvents.Add(GridSelectionClientEvents.RowSelectionChanged, _rowSelectionChanged);
            }
        }

        private string _cellSelectionChanging;

        /// <summary>
        /// Event fired before cell(s) are about to be selected (cancellable).
        /// Return false in order to cancel cell selection changing.            
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSelection.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.cell.element to get reference to cell DOM element.
        /// Use ui.cell.columnKey to get reference to column key.
        /// Use ui.cell.index to get column index.
        /// Use ui.cell.row to get reference to row DOM element.
        /// Use ui.cell.rowIndex to get row index.
        /// Use ui.selectedCells to get reference to selected cells object array.
        /// ui.manual - returns true if internal trigger.
        /// </summary>
        [HtmlAttributeName(Constants.SelectionTagHelper.CellSelectionChangingEventAttributeName)]
        public string CellSelectionChanging
        {
            get
            {
                return _cellSelectionChanging;
            }
            set
            {
                _cellSelectionChanging = value;
                ClientEvents.Add(GridSelectionClientEvents.CellSelectionChanging, _cellSelectionChanging);
            }
        }

        private string _cellSelectionChanged;

        /// <summary>
        /// Event fired after cell(s) are selected.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSelection.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.cell.element to get reference to cell DOM element.
        /// Use ui.cell.columnKey to get reference to column key.
        /// Use ui.cell.index to get column index.
        /// Use ui.cell.row to get reference to row DOM element.
        /// Use ui.cell.rowIndex to get row index.
        /// Use ui.selectedCells to get reference to selected cells object array.
        /// ui.manual - returns true if internal trigger.
        /// </summary>
        [HtmlAttributeName(Constants.SelectionTagHelper.CellSelectionChangedEventAttributeName)]
        public string CellSelectionChanged
        {
            get
            {
                return _cellSelectionChanged;
            }
            set
            {
                _cellSelectionChanged = value;
                ClientEvents.Add(GridSelectionClientEvents.CellSelectionChanged, _cellSelectionChanged);
            }
        }

        private string _activeCellChanging;

        /// <summary>
        /// Event fired before a cell becomes active (focus style applied) (cancellable).
        /// Return false in order to cancel active cell changing.   
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSelection.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.cell.element to get reference to cell DOM element.
        /// Use ui.cell.columnKey to get column key.
        /// Use ui.cell.index to get column index.
        /// Use ui.cell.row to get reference to row DOM element.
        /// Use ui.cell.rowIndex to get row index.
        /// </summary>[HtmlAttributeName(Constants.SelectionTagHelper.ActiveCellChangingEventAttributeName)]
        public string ActiveCellChanging
        {
            get
            {
                return _activeCellChanging;
            }
            set
            {
                _activeCellChanging = value;
                ClientEvents.Add(GridSelectionClientEvents.ActiveCellChanging, _activeCellChanging);
            }
        }

        private string _activeCellChanged;

        /// <summary>
        /// Event fired after a cell becomes active (focus style applied).
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSelection.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.cell.element to get reference to cell DOM element.
        /// Use ui.cell.columnKey to get column key.
        /// Use ui.cell.index to get column index.
        /// Use ui.cell.row to get reference to row DOM element.
        /// Use ui.cell.rowIndex to get row index.
        /// </summary>
        [HtmlAttributeName(Constants.SelectionTagHelper.ActiveCellChangedEventAttributeName)]
        public string ActiveCellChanged
        {
            get
            {
                return _activeCellChanged;
            }
            set
            {
                _activeCellChanged = value;
                ClientEvents.Add(GridSelectionClientEvents.ActiveCellChanged, _activeCellChanged);
            }
        }

        private string _activeRowChanging;

        /// <summary>
        /// Event fired before a row becomes active (focus style applied) (cancellable).
        /// Return false in order to cancel active row changing.            
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSelection.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.row.element to get reference to active row DOM element.
        /// Use ui.row.index to get active row index.
        /// </summary>
        [HtmlAttributeName(Constants.SelectionTagHelper.ActiveRowChangingEventAttributeName)]
        public string ActiveRowChanging
        {
            get
            {
                return _activeRowChanging;
            }
            set
            {
                _activeRowChanging = value;
                ClientEvents.Add(GridSelectionClientEvents.ActiveRowChanging, _activeRowChanging);
            }
        }

        private string _activeRowChanged;

        /// <summary>
        /// Event fired after a row becomes active (focus style applied). 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridSelection.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.row.element to get reference to active row DOM element.
        /// Use ui.row.index to get row index.
        /// </summary>
        [HtmlAttributeName(Constants.SelectionTagHelper.ActiveRowChangedEventAttributeName)]
        public string ActiveRowChanged
        {
            get
            {
                return _activeRowChanged;
            }
            set
            {
                _activeRowChanged = value;
                ClientEvents.Add(GridSelectionClientEvents.ActiveRowChanged, _activeRowChanged);
            }
        }
        #endregion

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
