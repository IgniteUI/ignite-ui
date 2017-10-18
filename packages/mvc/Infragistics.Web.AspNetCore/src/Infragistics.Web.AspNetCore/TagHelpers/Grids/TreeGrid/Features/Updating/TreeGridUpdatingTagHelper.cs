using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.TreeGrid.Features.Updating
{
    [HtmlTargetElement(Constants.TreeGridUpdatingTagHelper.ElementName,
        ParentTag = Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Grid.Features.Updating.Constants.DialogTemplateTagHelper.ElementName,
        Grid.Features.Updating.Constants.EditorsTemplateTagHelper.ElementName,
        Grid.Features.Updating.Constants.RowEditDialogOptionsTagHelper.ElementName,
        Grid.Features.Updating.Constants.UpdatingColumnSettingsTagHelper.ElementName)]
    public class TreeGridUpdatingTagHelper : TreeGridUpdating
    {
        #region Event Mappings

        private string _editRowStarting;

        /// <summary>
        /// Event which is raised before start row editing.
        /// Return false in order to cancel editing and do not show editors in row.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.rowID to get key or index of row.
        /// Use ui.rowAdding to check if that event is raised while new-row-adding.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.EditRowStartingEventAttributeName)]
        public string EditRowStarting
        {
            get
            {
                return _editRowStarting;
            }
            set
            {
                _editRowStarting = value;
                ClientEvents.Add(GridUpdatingClientEvents.EditRowStarting, _editRowStarting);
            }
        }

        private string _editRowStarted;

        /// <summary>
        /// Event which is raised after start row editing.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.rowID to get key or index of row.
        /// Use ui.rowAdding to check if that event is raised while new-row-adding.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.EditRowStartedEventAttributeName)]
        public string EditRowStarted
        {
            get
            {
                return _editRowStarted;
            }
            set
            {
                _editRowStarted = value;
                ClientEvents.Add(GridUpdatingClientEvents.EditRowStarted, _editRowStarted);
            }
        }

        private string _editRowEnding;

        /// <summary>
        /// Event which is raised before end row editing.
        /// Return false in order to cancel update of data source.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.rowID to get key or index of row.
        /// Use ui.keepEditing=true in order to keep editing. It has effect only when evt.originalEvent is defined.
        /// Use ui.update to check if value of any cell was modified and data source will be updated.
        /// Use ui.rowAdding to check if that event is raised while new-row-adding.
        /// Use ui.values[key] to get value of cell in column with the key. That is available only when ui.update is true.
        /// Use ui.oldValues[key] to get old value of cell in column with the key. That is available only when ui.update is true.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.EditRowEndingEventAttributeName)]
        public string EditRowEnding
        {
            get
            {
                return _editRowEnding;
            }
            set
            {
                _editRowEnding = value;
                ClientEvents.Add(GridUpdatingClientEvents.EditRowEnding, _editRowEnding);
            }
        }

        private string _editRowEnded;

        /// <summary>
        /// Event which is raised after end row editing.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.rowID to get key or index of row.
        /// Use ui.update to check if value of any cell was modified and data source will be updated.
        /// Use ui.rowAdding to check if that event is raised while new-row-adding.
        /// Use ui.values[key] to get value of cell in column with the key. That is available only when ui.update is true.
        /// Use ui.oldValues[key] to get old value of cell in column with the key. That is available only when ui.update is true.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.EditRowEndedEventAttributeName)]
        public string EditRowEnded
        {
            get
            {
                return _editRowEnded;
            }
            set
            {
                _editRowEnded = value;
                ClientEvents.Add(GridUpdatingClientEvents.EditRowEnded, _editRowEnded);
            }
        }

        private string _editCellStarting;

        /// <summary>
        /// Event which is raised before start cell editing.
        /// Return false in order to cancel start editing and do not show editors.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.rowID to get key or index of row.
        /// Use ui.columnIndex to get index of column.
        /// Use ui.columnKey to get key of column.
        /// Use ui.editor to get reference to igEditor.
        /// Use ui.value to get or set value of editor.
        /// Use ui.rowAdding to check if that event is raised while new-row-adding.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.EditCellStartingEventAttributeName)]
        public string EditCellStarting
        {
            get
            {
                return _editCellStarting;
            }
            set
            {
                _editCellStarting = value;
                ClientEvents.Add(GridUpdatingClientEvents.EditCellStarting, _editCellStarting);
            }
        }

        private string _editCellStarted;

        /// <summary>
        /// Event which is raised after start cell editing.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.rowID to get key or index of row.
        /// Use ui.columnIndex to get index of column.
        /// Use ui.columnKey to get key of column.
        /// Use ui.editor to get reference to igEditor.
        /// Use ui.value to get value of editor.
        /// Use ui.rowAdding to check if that event is raised while new-row-adding.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.EditCellStartedEventAttributeName)]
        public string EditCellStarted
        {
            get
            {
                return _editCellStarted;
            }
            set
            {
                _editCellStarted = value;
                ClientEvents.Add(GridUpdatingClientEvents.EditCellStarted, _editCellStarted);
            }
        }

        private string _editCellEnding;

        /// <summary>
        /// Event which is raised before end cell editing.
        /// Return false in order to cancel update of data source.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.rowID to get key or index of row.
        /// Use ui.columnIndex to get index of column.
        /// Use ui.columnKey to get key of column.
        /// Use ui.keepEditing=true in order to keep editing. It has effect only when evt.originalEvent is defined and only when editMode is "cell".
        /// Use ui.editor to get reference to igEditor.
        /// Use ui.value to get value of cell/editor. That value can be modified and it will be used to update data source.
        /// Use ui.oldValue to get old value.
        /// Use ui.update to check if value was modified and data source will be updated.
        /// Use ui.rowAdding to check if that event is raised while new-row-adding.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.EditCellEndingEventAttributeName)]
        public string EditCellEnding
        {
            get
            {
                return _editCellEnding;
            }
            set
            {
                _editCellEnding = value;
                ClientEvents.Add(GridUpdatingClientEvents.EditCellEnding, _editCellEnding);
            }
        }

        private string _editCellEnded;

        /// <summary>
        /// Event which is raised after end cell editing.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.rowID to get key or index of row.
        /// Use ui.columnIndex to get index of column.
        /// Use ui.columnKey to get key of column.
        /// Use ui.editor to get reference to igEditor.
        /// Use ui.value to get value of cell.
        /// Use ui.oldValue to get old value.
        /// Use ui.update to check if cell was modified and data source will be updated.
        /// Use ui.rowAdding to check if that event is raised while new-row-adding.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.EditCellEndedEventAttributeName)]
        public string EditCellEnded
        {
            get
            {
                return _editCellEnded;
            }
            set
            {
                _editCellEnded = value;
                ClientEvents.Add(GridUpdatingClientEvents.EditCellEnded, _editCellEnded);
            }
        }

        private string _rowAdding;

        /// <summary>
        /// Event which is raised before adding new row.
        /// Return false in order to cancel adding new row to data source.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.values[key] to get new value of cell in column with the key.
        /// Use ui.oldValues[key] to get default value (before editing) of cell in column with the key.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.RowAddingEventAttributeName)]
        public string RowAdding
        {
            get
            {
                return _rowAdding;
            }
            set
            {
                _rowAdding = value;
                ClientEvents.Add(GridUpdatingClientEvents.RowAdding, _rowAdding);
            }
        }

        private string _rowAdded;

        /// <summary>
        /// Event which is raised after adding new row.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.values[key] to get new value of cell in column with the key.
        /// Use ui.oldValues[key] to get default value (before editing) of cell in column with the key.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.RowAddedEventAttributeName)]
        public string RowAdded
        {
            get
            {
                return _rowAdded;
            }
            set
            {
                _rowAdded = value;
                ClientEvents.Add(GridUpdatingClientEvents.RowAdded, _rowAdded);
            }
        }

        private string _rowDeleting;

        /// <summary>
        /// Event which is raised before row deleting.
        /// Return false in order to cancel.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.element to get reference to jquery object which represents TR of row to delete.
        /// Use ui.rowID to get key or index of row to delete.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.RowDeletingEventAttributeName)]
        public string RowDeleting
        {
            get
            {
                return _rowDeleting;
            }
            set
            {
                _rowDeleting = value;
                ClientEvents.Add(GridUpdatingClientEvents.RowDeleting, _rowDeleting);
            }
        }

        private string _rowDeleted;

        /// <summary>
        /// Event which is raised after row deleting.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.element to get reference to jquery object which represents TR of row to delete.
        /// Use ui.rowID to get key or index of row to delete.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.RowDeletedEventAttributeName)]
        public string RowDeleted
        {
            get
            {
                return _rowDeleted;
            }
            set
            {
                _rowDeleted = value;
                ClientEvents.Add(GridUpdatingClientEvents.RowDeleted, _rowDeleted);
            }
        }

        private string _dataDirty;

        /// <summary>
        /// Event which is raised when autoCommit of grid is not enabled and grid has pending transaction which may fail to be correctly rendered.
        /// Application should process that event and it may trigger commit of grid.
        /// Return false in order to prevent exception.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.DataDirtyEventAttributeName)]
        public string DataDirty
        {
            get
            {
                return _dataDirty;
            }
            set
            {
                _dataDirty = value;
                ClientEvents.Add(GridUpdatingClientEvents.DataDirty, _dataDirty);
            }
        }

        private string _generatePrimaryKeyValue;

        /// <summary>
        /// Event which is raised before adding new row to get value of cell for primaryKey column.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.value to set unique record-key-identifier for new row. It is prefilled with suggested value (defaultValue of column or number of rows in data source).
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.GeneratePrimaryKeyValueEventAttributeName)]
        public string GeneratePrimaryKeyValue
        {
            get
            {
                return _generatePrimaryKeyValue;
            }
            set
            {
                _generatePrimaryKeyValue = value;
                ClientEvents.Add(GridUpdatingClientEvents.GeneratePrimaryKeyValue, _generatePrimaryKeyValue);
            }
        }

        private string _rowEditDialogBeforeOpen;

        /// <summary>
        /// Event fired before the row edit dialog is opened. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.dialogElement to get reference to row edit dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.RowEditDialogBeforeOpenEventAttributeName)]
        public string RowEditDialogBeforeOpen
        {
            get
            {
                return _rowEditDialogBeforeOpen;
            }
            set
            {
                _rowEditDialogBeforeOpen = value;
                ClientEvents.Add(GridUpdatingClientEvents.RowEditDialogBeforeOpen, _rowEditDialogBeforeOpen);
            }
        }

        private string _rowEditDialogAfterOpen;

        /// <summary>
        /// Event fired after the row edit dialog is opened. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.dialogElement to get reference to row edit dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.RowEditDialogAfterOpenEventAttributeName)]
        public string RowEditDialogAfterOpen
        {
            get
            {
                return _rowEditDialogAfterOpen;
            }
            set
            {
                _rowEditDialogAfterOpen = value;
                ClientEvents.Add(GridUpdatingClientEvents.RowEditDialogAfterOpen, _rowEditDialogAfterOpen);
            }
        }

        private string _rowEditDialogBeforeClose;

        /// <summary>
        /// Event fired before the row edit dialog is closed.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.dialogElement to get reference to row edit dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.RowEditDialogBeforeCloseEventAttributeName)]
        public string RowEditDialogBeforeClose
        {
            get
            {
                return _rowEditDialogBeforeClose;
            }
            set
            {
                _rowEditDialogBeforeClose = value;
                ClientEvents.Add(GridUpdatingClientEvents.RowEditDialogBeforeClose, _rowEditDialogBeforeClose);
            }
        }

        private string _rowEditDialogAfterClose;

        /// <summary>
        /// Event fired after the row edit dialog is closed.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.dialogElement to get reference to row edit dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.RowEditDialogAfterCloseEventAttributeName)]
        public string RowEditDialogAfterClose
        {
            get
            {
                return _rowEditDialogAfterClose;
            }
            set
            {
                _rowEditDialogAfterClose = value;
                ClientEvents.Add(GridUpdatingClientEvents.RowEditDialogAfterClose, _rowEditDialogAfterClose);
            }
        }

        private string _rowEditDialogContentsRendered;

        /// <summary>
        /// Event fired after the row edit dialog is rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridUpdating.
        /// Use ui.dialogElement to get reference to row edit dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Updating.Constants.UpdatingTagHelper.RowEditDialogContentsRenderedEventAttributeName)]
        public string RowEditDialogContentsRendered
        {
            get
            {
                return _rowEditDialogContentsRendered;
            }
            set
            {
                _rowEditDialogContentsRendered = value;
                ClientEvents.Add(GridUpdatingClientEvents.RowEditDialogContentsRendered, _rowEditDialogContentsRendered);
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

            context.Items.Add<GridUpdating>(this);
            await output.GetChildContentAsync();

            context.Items.Get<TreeGridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
