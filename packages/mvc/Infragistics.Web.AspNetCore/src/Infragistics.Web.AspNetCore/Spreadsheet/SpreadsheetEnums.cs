namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Specifies the selection is updated when interacting with the cells via the mouse or keyboard.
	/// </summary>
	public enum SpreadsheetSelectionMode
	{
		/// <summary>
		/// The selection is replaced when dragging the mouse to select a cell or range of cells.
		/// Similarly when navigating via the keyboard a new selection is created.
		/// One may add a new range by holding the Ctrl key and using the mouse and one may alter the selection range containing the active cell
		/// by holding the Shift key down while clicking with the mouse or navigating with the keyboard such as with the arrow keys.
		/// </summary>
		Normal,
		/// <summary>
		/// The selection range in the cellRanges representing the active cell is updated as one uses the mouse to select a cell or navigating via the keyboard.
		/// </summary>
		ExtendedSelection,
		/// <summary>
		/// New cell ranges are added to the cellRanges without needing to hold down the ctrl key when dragging via the mouse and a range is added with the first arrow key navigation after entering the mode.
		/// One can enter the mode by pressing Shift+F8.
		/// </summary>
		AddToSelection
	}

	/// <summary>
	/// Specifies direction of the cell adjacent to the activeCell that should be activated when the enter key is pressed.
	/// </summary>
	public enum SpreadsheetEnterKeyNavigationDirection
	{
		/// <summary>
		/// The cell below should be activated.
		/// </summary>
		Down,
		/// <summary>
		/// The cell to the right should be activated.
		/// </summary>
		Right,
		/// <summary>
		/// The cell above should be activated.
		/// </summary>
		Up,
		/// <summary>
		/// The cell to the left should be activated.
		/// </summary>
		Left
	}
}