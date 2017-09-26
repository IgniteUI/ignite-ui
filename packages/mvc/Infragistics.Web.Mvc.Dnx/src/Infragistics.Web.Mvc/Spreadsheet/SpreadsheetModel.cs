using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using System.Collections.Generic;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Class describing options available for the Spreadsheet.
	/// </summary>
	public class SpreadsheetModel : ModelWidgetBase
	{
		#region Members
		private IHtmlHelper _helper;
		#endregion

		#region Constructor
		/// <summary>
		/// Create Spreadsheet
		/// </summary>
		public SpreadsheetModel()
		{
		}
		#endregion // Constructor

		#region Helper
		internal IHtmlHelper Helper
		{
			get { return this._helper; }
			set { this._helper = value; }
		}
		#endregion

		#region Public Properties
		/// <summary>
		/// Sets the ID of the Spreadsheet.
		/// </summary>
		public string ID { get; set; }

		/// <summary>
		/// Gets sets width of Spreadsheet. 
		/// </summary>
		/// <remarks>
		/// <p class="body">The numeric and string values (valid html units for size) are supported. It includes %, px, em and other units.</p>
		/// </remarks>
		public string Width
		{
			get { return GetString("width"); }
			set { SetString("width", value); }
		}

		/// <summary>
		/// Gets sets height of Spreadsheet.
		/// </summary>
		/// <remarks>
		/// <p class="body">The numeric and string values (valid html units for size) are supported. It includes %, px, em and other units.</p>
		/// </remarks>
		public string Height
		{
			get { return GetString("height"); }
			set { SetString("height", value); }
		}

		/// <summary>
		/// Gets sets the A1 format address of the current active cell within the selected worksheet.
		/// </summary>
		public string ActiveCell
		{
			get { return GetString("activeCell"); }
			set { SetString("activeCell", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating whether the scroll lock key is toggled.
		/// This property is used when certain keys are pressed while the control has focus.
		/// For example if an arrow key is pressed while the scroll lock is enabled the cell area will be scrolled rather than changing the active cell.
		///		Note: This property is not maintained/changed by the control. It is just queried when performing actions that consider whether the scroll lock is enabled.
		/// </summary>
		public bool? IsScrollLocked
		{
			get { return GetBool("isScrollLocked"); }
			set { SetBool("isScrollLocked", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating whether the spreadsheet allows adding worksheets.
		/// </summary>
		public bool? AllowAddWorksheet
		{
			get { return GetBool("allowAddWorksheet"); }
			set { SetBool("allowAddWorksheet", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating whether the spreadsheet allows deleting worksheets.
		/// </summary>
		public bool? AllowDeleteWorksheet
		{
			get { return GetBool("allowDeleteWorksheet"); }
			set { SetBool("allowDeleteWorksheet", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating if the grid lines are displayed in the selected worksheets.
		/// </summary>
		public bool? AreGridlinesVisible
		{
			get { return GetBool("areGridlinesVisible"); }
			set { SetBool("areGridlinesVisible", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating if the row and column headers are displayed for the selected worksheets.
		/// </summary>
		public bool? AreHeadersVisible
		{
			get { return GetBool("areHeadersVisible"); }
			set { SetBool("areHeadersVisible", value); }
		}

		/// <summary>
		/// Returns or sets an enumeration indicating the direction of the cell adjacent to the activeCell that should be activated when the enter key is pressed.
		/// This property is only used if the isEnterKeyNavigationEnabled is set to true. Also, the reverse direction is navigated when Shift + Enter are pressed.
		/// </summary>
		public SpreadsheetEnterKeyNavigationDirection? EnterKeyNavigationDirection
		{
			get { return GetStringEnum<SpreadsheetEnterKeyNavigationDirection>("enterKeyNavigationDirection"); }
			set { SetStringEnum<SpreadsheetEnterKeyNavigationDirection>("enterKeyNavigationDirection", value); }
		}

		/// <summary>
		/// Gets sets the number of decimal places by which a whole number typed in during edit mode should be adjusted when isFixedDecimalEnabled is true.
		/// </summary>
		public int? FixedDecimalPlaceCount
		{
			get { return GetInt("fixedDecimalPlaceCount"); }
			set { SetInt("fixedDecimalPlaceCount", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating whether the adjacent cell indicated by the enterKeyNavigationDirection should be navigated to when the enter key is pressed.
		/// </summary>
		public bool? IsEnterKeyNavigationEnabled
		{
			get { return GetBool("isEnterKeyNavigationEnabled"); }
			set { SetBool("isEnterKeyNavigationEnabled", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating if the formula bar is displayed within the Spreadsheet.
		/// </summary>
		public bool? IsFixedDecimalEnabled
		{
			get { return GetBool("isFixedDecimalEnabled"); }
			set { SetBool("isFixedDecimalEnabled", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating if the formula bar is displayed within the Spreadsheet.
		/// </summary>
		public bool? IsFormulaBarVisible
		{
			get { return GetBool("isFormulaBarVisible"); }
			set { SetBool("isFormulaBarVisible", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating whether the control is in "End mode".
		/// End mode is a mode that affects certain keyboard navigation such as navigating with the arrow keys.
		/// For example when in end mode and one presses the right arrow, the activeCell will be changed to be the first cell to the right of the current ActiveCell that has a value(even if the value is "").
		/// If there were no cells to the right with a value then it would activate the right most cell in that row.
		/// End mode will end automatically such as when one presses an arrow key.
		/// </summary>
		public bool? IsInEndMode
		{
			get { return GetBool("isInEndMode"); }
			set { SetBool("isInEndMode", value); }
		}

		/// <summary>
		/// Gets sets a boolean indicating whether undo is enabled for the control.
		/// </summary>
		public bool? IsUndoEnabled
		{
			get { return GetBool("isUndoEnabled"); }
			set { SetBool("isUndoEnabled", value); }
		}

		/// <summary>
		/// Gets sets the width of the name box within the formula bar.
		/// </summary>
		public int? NameBoxWidth
		{
			get { return GetInt("nameBoxWidth"); }
			set { SetInt("nameBoxWidth", value); }
		}

		/// <summary>
		/// Gets sets a value indicating how the selection is updated when interacting with the cells via the mouse or keyboard.
		/// </summary>
		public SpreadsheetSelectionMode? SelectionMode
		{
			get { return GetStringEnum<SpreadsheetSelectionMode>("selectionMode"); }
			set { SetCamelizedStringEnum<SpreadsheetSelectionMode>("selectionMode", value); }
		}

		/// <summary>
		/// Returns or sets the position of the screen tip used to display the input message for the data validation rule associated with the active cell.
		/// </summary>
		public ValidationInputMessagePosition ValidationInputMessagePosition
		{
			get { return this.GetModel<ValidationInputMessagePosition>("validationInputMessagePosition"); }
			set { this.SetModel<ValidationInputMessagePosition>("validationInputMessagePosition", value); }
		}

		/// <summary>
		/// Returns or sets the URL of the workbook whose information is displayed in the control.
		/// </summary>
		public string WorkbookURL { get; set; }

		/// <summary>
		/// Gets sets the magnification of the selected worksheets.
		/// </summary>
		public int? ZoomLevel
		{
			get { return GetInt("zoomLevel"); }
			set { SetInt("zoomLevel", value); }
		}

		/// <summary>
		/// Sets custom attributes of the div on which the spreadsheet widget will be created.
		/// </summary>
		public IDictionary<string, object> HtmlAttributes { get; set; }
		#endregion

		// workbookURL
	}

	/// <summary>
	/// Returns or sets the position of the screen tip used to display the input message for the data validation rule associated with the active cell.
	/// </summary>
	public class ValidationInputMessagePosition : ModelBase
	{
		/// <summary>
		/// Defines x position of the validation message
		/// </summary>
		public int? X
		{
			get { return GetInt("x"); }
			set { SetInt("x", value); }
		}

		/// <summary>
		/// Defines y position of the validation message
		/// </summary>
		public int? Y
		{
			get { return GetInt("y"); }
			set { SetInt("y", value); }
		}
	}
}