#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// defines options for the Updating feature
	/// </summary>
	public class GridUpdating : GridInheritableFeature
	{
		#region Constants
		#endregion

		#region Constructor
		/// <summary>
		/// initializes the grid updating feature with default values 
		/// </summary>
		public GridUpdating()
		{
			this.ColumnSettings = new List<ColumnUpdatingSetting>();
			this.SetString("name", "Updating");
		}
		#endregion

		#region Name override
		/// <summary>
		/// Paging
		/// </summary>
		public override string Name
		{
			get
			{
				return this.GetString("name");
			}
		}
		#endregion

		#region Public Properties

		/// <summary>
		/// the edit mode of grid
		/// </summary>
		public GridEditMode? EditMode
		{
			get { return (GridEditMode?)Enum.Parse(typeof(GridEditMode?), this.GetString("editMode"), true); }
			set { this.SetString("editMode", value == null ? null : value.ToString().ToLower()); }
		}

		/// <summary>
		/// the events which trigger start edit mode in grid
		/// </summary>
		public GridStartEditTriggers? StartEditTriggers
		{
			get
			{
				string val = this.GetString("startEditTriggers");
				if (string.IsNullOrEmpty(val))
					return null;
				int num = 0;
				if (val.IndexOf("Click") >= 0)
					num |= (int)GridStartEditTriggers.Click;
				if (val.IndexOf("DblClick") >= 0)
					num |= (int)GridStartEditTriggers.DblClick;
				if (val.IndexOf("Enter") >= 0)
					num |= (int)GridStartEditTriggers.Enter;
				if (val.IndexOf("F2") >= 0)
					num |= (int)GridStartEditTriggers.F2;
				return (GridStartEditTriggers?)num;
			}
			set
			{
				string vals = null;
				if (value != null)
				{
					int num = (int)value;
					if ((num & (int)GridStartEditTriggers.Click) == (int)GridStartEditTriggers.Click)
						vals = "Click";
					if ((num & (int)GridStartEditTriggers.DblClick) == (int)GridStartEditTriggers.DblClick)
						vals = (vals == null) ? "DblClick" : (vals + ",DblClick");
					if ((num & (int)GridStartEditTriggers.Enter) == (int)GridStartEditTriggers.Enter)
						vals = (vals == null) ? "Enter" : (vals + ",Enter");
					if ((num & (int)GridStartEditTriggers.F2) == (int)GridStartEditTriggers.F2)
						vals = (vals == null) ? "F2" : (vals + ",F2");
				}
				this.SetString("startEditTriggers", vals);
			}
		}

		/// <summary>
		/// value false disables add-new-row functionality
		/// </summary>
		public bool? EnableAddRow
		{
			get { return this.GetBool("enableAddRow"); }
			set { this.SetBool("enableAddRow", value); }
		}

		/// <summary>
		/// value false disables delete row functionality
		/// </summary>
		public bool? EnableDeleteRow
		{
			get { return this.GetBool("enableDeleteRow"); }
			set { this.SetBool("enableDeleteRow", value); }
		}

		/// <summary>
		/// value false disables Done and Cancel buttons
		/// </summary>
		public bool? ShowDoneCancelButtons
		{
			get { return this.GetBool("showDoneCancelButtons"); }
			set { this.SetBool("showDoneCancelButtons", value); }
		}

		/// <summary>
		/// value true enables validation of values in all editors in grid
		/// </summary>
		public bool? Validation
		{
			get { return this.GetBool("validation"); }
			set { this.SetBool("validation", value); }
		}

		/// <summary>
		/// value false will disable exception, which is raised when grid has pending transactions and may fail to render data correctly.
		/// </summary>
		public bool? EnableDataDirtyException
		{
			get { return this.GetBool("enableDataDirtyException"); }
			set { this.SetBool("enableDataDirtyException", value); }
		}

		/// <summary>
		/// Text for the Done button
		/// </summary>
		public string DoneLabel
		{
			get { return this.GetString("doneLabel"); }
			set { this.SetString("doneLabel", value); }
		}

		/// <summary>
		/// Tooltip for the Done button
		/// </summary>
		public string DoneTooltip
		{
			get { return this.GetString("doneTooltip"); }
			set { this.SetString("doneTooltip", value); }
		}

		/// <summary>
		/// Text for the Cancel button
		/// </summary>
		public string CancelLabel
		{
			get { return this.GetString("cancelLabel"); }
			set { this.SetString("cancelLabel", value); }
		}

		/// <summary>
		/// Tooltip for the Cancel button
		/// </summary>
		public string CancelTooltip
		{
			get { return this.GetString("cancelTooltip"); }
			set { this.SetString("cancelTooltip", value); }
		}

		/// <summary>
		/// Text for the add-new-row button
		/// </summary>
		public string AddRowLabel
		{
			get { return this.GetString("addRowLabel"); }
			set { this.SetString("addRowLabel", value); }
		}

		/// <summary>
		/// Tooltip for the add-new-row button
		/// </summary>
		public string AddRowTooltip
		{
			get { return this.GetString("addRowTooltip"); }
			set { this.SetString("addRowTooltip", value); }
		}

		/// <summary>
		/// Text for the delete-row button
		/// </summary>
		public string DeleteRowLabel
		{
			get { return this.GetString("deleteRowLabel"); }
			set { this.SetString("deleteRowLabel", value); }
		}

		/// <summary>
		/// Tooltip for the delete-row button
		/// </summary>
		public string DeleteRowTooltip
		{
			get { return this.GetString("deleteRowTooltip"); }
			set { this.SetString("deleteRowTooltip", value); }
		}

        /// <summary>
        /// list of column settings 
        /// </summary>
        [HtmlAttributeNotBound]
        public List<ColumnUpdatingSetting> ColumnSettings
		{
			get { return this.GetIEnumerable<List<ColumnUpdatingSetting>>("columnSettings"); }
			set { this.SetIEnumerable("columnSettings", value); }
		}

		/// <summary>
		/// Enables horizontal move to the right on Enter while editing a cell.
		/// </summary>
		public bool? HorizontalMoveOnEnter
		{
			get { return this.GetBool("horizontalMoveOnEnter"); }
			set { this.SetBool("horizontalMoveOnEnter", value); }
		}

		/// <summary>
		/// Enables excel navigating style while editing a cell
		/// </summary>
		public bool? ExcelNavigationMode
		{
			get { return this.GetBool("excelNavigationMode"); }
			set { this.SetBool("excelNavigationMode", value); }
		}
		/// <summary>

		/// Specifies a custom function to be called when AJAX request to the updateUrl option succeeds. 
		/// Receives as argument the data returned by the server
		/// </summary>
		public string SaveChangesSuccessHandler
		{
			get { return this.GetString("saveChangesSuccessHandler"); }
			set { this.SetString("saveChangesSuccessHandler", value); }
		}
		/// <summary>

		/// Specifies a custom function to be called when AJAX request to the updateUrl option fails. 
		/// Receives three arguments - the jqXHR, string describing the type of error and an optional exception object
		/// </summary>
		public string SaveChangesErrorHandler
		{
			get { return this.GetString("saveChangesErrorHandler"); }
			set { this.SetString("saveChangesErrorHandler", value); }
		}

		/// <summary>
		/// Used when editing is disabled for a particular column
		/// </summary>
		public bool? ShowReadonlyEditors
		{
			get { return this.GetBool("showReadonlyEditors"); }
			set { this.SetBool("showReadonlyEditors", value); }
		}

		/// <summary>
		/// The swipe distance when on touch to trigger row delete button to appear
		/// </summary>
		public string SwipeDistance
		{
			get { return this.GetString("swipeDistance"); }
			set { this.SetString("swipeDistance", value); }
		}
		/// <summary>

		/// Controls whether the widget will wrap around the grid when editing reaches
		/// a cell in one of the edges of the data view.
		/// </summary>
		public bool? WrapAround
		{
			get { return this.GetBool("wrapAround"); }
			set { this.SetBool("wrapAround", value); }
		}
        /// <summary>

        /// A list of options controlling the rendering behavior of the row edit dialog.
        /// If the edit mode is not 'dialog' these have no effect.
        /// </summary>
        [HtmlAttributeNotBound]
        public RowEditDialogOptions RowEditDialogOptions
		{
			get { return this.GetModel<RowEditDialogOptions>("rowEditDialogOptions"); }
			set { this.SetModel<RowEditDialogOptions>("rowEditDialogOptions", value); }
		}
		/// <summary>
		/// Name of the dialog widget to be used. It should inherit from $.ui.igGridModalDialog.
		/// </summary>
		public string DialogWidget
		{
			get { return this.GetString("dialogWidget"); }
			set { this.SetString("dialogWidget", value); }
		}
		#endregion

		#region TransformDataSource
		/// <summary>
		/// 
		/// </summary>
		/// <param name="queryString"></param>
		/// <param name="grid"></param>
		/// <param name="queryable"></param>
		public override void TransformDataSource(IQueryCollection queryString, IGridModel grid, out IQueryable queryable)
		{
			queryable = ((IQueryable)grid.DataSource);
		}
		#endregion
	}
}