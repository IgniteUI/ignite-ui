using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for Spreadsheet.
	/// </summary>
	public class SpreadsheetWrapper
	{
		#region Members
		private IHtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model <see cref="SpreadsheetModel"/> for this wrapper.
		/// </summary>
		public SpreadsheetModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// Constructor of the Spreadsheet wrapper.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="helper"></param>
		public SpreadsheetWrapper(string id, IHtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new SpreadsheetModel();
			this.Model.Helper = helper;
			if (id != null) {
				this.Model.ID = id;
			}
		}
		#endregion

		#region Setters
		/// <summary>
		/// Sets the ID of the Spreadsheet.
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public SpreadsheetWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// Gets sets width of Spreadsheet.
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public SpreadsheetWrapper Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// Gets sets height of Spreadsheet.
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public SpreadsheetWrapper Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		/// <summary>
		/// Gets sets the A1 format address of the current active cell within the selected worksheet.
		/// </summary>
		/// <param name="activeCell"></param>
		/// <returns></returns>
		public SpreadsheetWrapper ActiveCell(string activeCell)
		{
			this.Model.ActiveCell = activeCell;
			return this;
		}

		/// <summary>
		/// Gets sets a boolean indicating whether the scroll lock key is toggled.
		/// This property is used when certain keys are pressed while the control has focus.
		/// For example if an arrow key is pressed while the scroll lock is enabled the cell area will be scrolled rather than changing the active cell.
		///		Note: This property is not maintained/changed by the control. It is just queried when performing actions that consider whether the scroll lock is enabled.
		/// </summary>
		/// <param name="isScrollLocked"></param>
		/// <returns></returns>
		public SpreadsheetWrapper IsScrollLocked(bool? isScrollLocked)
		{
			this.Model.IsScrollLocked = isScrollLocked;
			return this;
		}

		/// <summary>
		/// Gets sets a boolean indicating whether the spreadsheet allows adding worksheets.
		/// </summary>
		/// <param name="allowAddWorksheet"></param>
		/// <returns></returns>
		public SpreadsheetWrapper AllowAddWorksheet(bool? allowAddWorksheet)
		{
			this.Model.AllowAddWorksheet = allowAddWorksheet;
			return this;
		}

		/// <summary>
		///  Gets sets a boolean indicating whether the spreadsheet allows deleting worksheets.
		/// </summary>
		/// <param name="allowDeleteWorksheet"></param>
		/// <returns></returns>
		public SpreadsheetWrapper AllowDeleteWorksheet(bool? allowDeleteWorksheet)
		{
			this.Model.AllowDeleteWorksheet = allowDeleteWorksheet;
			return this;
		}

		/// <summary>
		/// Gets sets a boolean indicating if the grid lines are displayed in the selected worksheets.
		/// </summary>
		/// <param name="areGridlinesVisible"></param>
		/// <returns></returns>
		public SpreadsheetWrapper AreGridlinesVisible(bool? areGridlinesVisible)
		{
			this.Model.AreGridlinesVisible = areGridlinesVisible;
			return this;
		}

		/// <summary>
		/// Gets sets a boolean indicating if the row and column headers are displayed for the selected worksheets.
		/// </summary>
		/// <param name="areHeadersVisible"></param>
		/// <returns></returns>
		public SpreadsheetWrapper AreHeadersVisible(bool? areHeadersVisible)
		{
			this.Model.AreHeadersVisible = areHeadersVisible;
			return this;
		}

		/// <summary>
		/// Returns or sets an enumeration indicating the direction of the cell adjacent to the activeCell that should be activated when the enter key is pressed.
		/// This property is only used if the isEnterKeyNavigationEnabled is set to true. Also, the reverse direction is navigated when Shift + Enter are pressed.
		/// </summary>
		/// <param name="enterKeyNavigationDirection"></param>
		/// <returns></returns>
		public SpreadsheetWrapper EnterKeyNavigationDirection(SpreadsheetEnterKeyNavigationDirection? enterKeyNavigationDirection)
		{
			this.Model.EnterKeyNavigationDirection = enterKeyNavigationDirection;
			return this;
		}

		/// <summary>
		/// Gets sets the number of decimal places by which a whole number typed in during edit mode should be adjusted when isFixedDecimalEnabled is true.
		/// </summary>
		/// <param name="fixedDecimalPlaceCount"></param>
		/// <returns></returns>
		public SpreadsheetWrapper FixedDecimalPlaceCount(int? fixedDecimalPlaceCount)
		{
			this.Model.FixedDecimalPlaceCount = fixedDecimalPlaceCount;
			return this;
		}

		/// <summary>
		/// Gets sets a boolean indicating whether the adjacent cell indicated by the enterKeyNavigationDirection should be navigated to when the enter key is pressed.
		/// </summary>
		/// <param name="isEnterKeyNavigationEnabled"></param>
		/// <returns></returns>
		public SpreadsheetWrapper IsEnterKeyNavigationEnabled(bool? isEnterKeyNavigationEnabled)
		{
			this.Model.IsEnterKeyNavigationEnabled = isEnterKeyNavigationEnabled;
			return this;
		}

		/// <summary>
		/// Gets sets a boolean indicating if the formula bar is displayed within the Spreadsheet.
		/// </summary>
		/// <param name="isFixedDecimalEnabled"></param>
		/// <returns></returns>
		public SpreadsheetWrapper IsFixedDecimalEnabled(bool? isFixedDecimalEnabled)
		{
			this.Model.IsFixedDecimalEnabled = isFixedDecimalEnabled;
			return this;
		}

		/// <summary>
		/// Gets sets a boolean indicating if the formula bar is displayed within the Spreadsheet.
		/// </summary>
		/// <param name="isFormulaBarVisible"></param>
		/// <returns></returns>
		public SpreadsheetWrapper IsFormulaBarVisible(bool? isFormulaBarVisible)
		{
			this.Model.IsFormulaBarVisible = isFormulaBarVisible;
			return this;
		}

		/// <summary>
		/// Gets sets a boolean indicating whether the control is in "End mode".
		/// End mode is a mode that affects certain keyboard navigation such as navigating with the arrow keys.
		/// For example when in end mode and one presses the right arrow, the activeCell will be changed to be the first cell to the right of the current ActiveCell that has a value(even if the value is "").
		/// If there were no cells to the right with a value then it would activate the right most cell in that row.
		/// End mode will end automatically such as when one presses an arrow key.
		/// </summary>
		/// <param name="isInEndMode"></param>
		/// <returns></returns>
		public SpreadsheetWrapper IsInEndMode(bool? isInEndMode)
		{
			this.Model.IsInEndMode = isInEndMode;
			return this;
		}

		/// <summary>
		/// Gets sets a boolean indicating whether undo is enabled for the control.
		/// </summary>
		/// <param name="isUndoEnabled"></param>
		/// <returns></returns>
		public SpreadsheetWrapper IsUndoEnabled(bool? isUndoEnabled)
		{
			this.Model.IsUndoEnabled = isUndoEnabled;
			return this;
		}

		/// <summary>
		/// Gets sets the width of the name box within the formula bar.
		/// </summary>
		/// <param name="nameBoxWidth"></param>
		/// <returns></returns>
		public SpreadsheetWrapper NameBoxWidth(int? nameBoxWidth)
		{
			this.Model.NameBoxWidth = nameBoxWidth;
			return this;
		}

		/// <summary>
		/// Gets sets a value indicating how the selection is updated when interacting with the cells via the mouse or keyboard.
		/// </summary>
		/// <param name="selectionMode"></param>
		/// <returns></returns>
		public SpreadsheetWrapper SelectionMode(SpreadsheetSelectionMode? selectionMode)
		{
			this.Model.SelectionMode = selectionMode;
			return this;
		}

		/// <summary>
		/// Returns or sets the position of the screen tip used to display the input message for the data validation rule associated with the active cell.
		/// </summary>
		/// <param name="action"></param>
		/// <returns></returns>
		public SpreadsheetWrapper ValidationInputMessagePosition(Action<ValidationInputMessagePositionWrapper> action)
		{
			if (action != null)
			{
				ValidationInputMessagePositionWrapper wrapper = new ValidationInputMessagePositionWrapper(this.Model.ValidationInputMessagePosition);
				action(wrapper);
			}
			return this as SpreadsheetWrapper;
		}

		/// <summary>
		/// Returns or sets the URL of the workbook whose information is displayed in the control.
		/// </summary>
		/// <param name="url"></param>
		/// <returns></returns>
		public SpreadsheetWrapper WorkbookURL(string url) {
			this.Model.WorkbookURL = url;
			return this as SpreadsheetWrapper;
		}

		/// <summary>
		/// Gets sets the magnification of the selected worksheets.
		/// </summary>
		/// <param name="zoomLevel"></param>
		/// <returns></returns>
		public SpreadsheetWrapper ZoomLevel(int? zoomLevel)
		{
			this.Model.ZoomLevel = zoomLevel;
			return this;
		}

		/// <summary>
		/// Sets custom attributes of the div on which the spreadsheet widget will be created.
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public SpreadsheetWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}
		#endregion

		#region Setters: ClientEvents

		/// <summary>
		/// <see cref="ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events"></param>
		/// <returns></returns>
		public SpreadsheetWrapper ClientEvents(Dictionary<string, string> events)
		{
			this.Model.ClientEvents = events;
			return this;
		}

		/// <summary>
		/// <see cref="ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
		public SpreadsheetWrapper AddClientEvent(string eventName, string jsFunction)
		{
			this.Model.AddClientEvent(eventName, jsFunction);
			return this;
		}
		#endregion

		#region Public Methods
		/// <summary>
		/// Render the spreadsheet widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <param name="useExistingElement">Flag to skip rendering the HTML element to initialize the control on.</param>
		/// <returns>A HTML div with an input inside it and a script tag bellow the div that adds the video player widget to the div.</returns>
		public HtmlString Render(bool useExistingElement = false)
		{
			return new HtmlString(new SpreadsheetRenderer(this._helper, this.Model).Render(useExistingElement));
		}
		#endregion // Public Methods
	}

	/// <summary>
	/// Returns or sets the position of the screen tip used to display the input message for the data validation rule associated with the active cell.
	/// </summary>
	public class ValidationInputMessagePositionWrapper
	{
		#region Properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ValidationInputMessagePosition Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// Returns or sets the position of the screen tip used to display the input message for the data validation rule associated with the active cell.
		/// </summary>
		/// <param name="model">The model</param>
		public ValidationInputMessagePositionWrapper(ValidationInputMessagePosition model)
		{
			this.Model = model;
		}

		#endregion

		#region Setters (Chaining)
		/// <summary>
		/// Defines x position of the validation message
		/// </summary>
		/// <param name="x"></param>
		/// <returns></returns>
		public ValidationInputMessagePositionWrapper X(int? x)
		{
			this.Model.X = x;
			return this;
		}

		/// <summary>
		/// Defines y position of the validation message
		/// </summary>
		/// <param name="y"></param>
		/// <returns></returns>
		public ValidationInputMessagePositionWrapper Y(int? y)
		{
			this.Model.Y = y;
			return this;
		}
		#endregion

	}
}