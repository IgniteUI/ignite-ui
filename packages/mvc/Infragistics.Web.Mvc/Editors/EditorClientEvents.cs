using System;
namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of base client events exposed by all editor controls.
	/// </summary>
	public abstract class BaseEditorClientEvents
	{
		/// <summary>
		/// Event which is raised when input field of editor gets focus.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.element to obtain a reference to the event target.</para>
		/// Use ui.editorInput to get a reference to the editor field.
		/// </summary>
		public const string Focus = "focus";
		/// <summary>
		/// Event which is raised when input field of editor loses focus.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.element to obtain a reference to the event target.</para>
		/// Use ui.editorInput to get a reference to the editor field.
		/// </summary>
		public const string Blur = "blur";
		/// <summary>
		/// Event which is raised on mousedown event.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.element to obtain a reference to the event target.</para>
		/// Use ui.editorInput to get a reference to the editor field.
		/// </summary>
		public const string MouseDown = "mousedown";
		/// <summary>
		/// Event which is raised on mouseup event.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.element to obtain a reference to the event target.</para>
		/// Use ui.editorInput to get a reference to the editor field.
		/// </summary>
		public const string MouseUp = "mouseup";
		/// <summary>
		/// Event which is raised on mousemove at any part of editor including drop-down list.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.element to obtain a reference to the event target.</para>
		/// Use ui.editorInput to get a reference to the editor field.
		/// </summary>
		public const string MouseMove = "mousemove";
		/// <summary>
		/// Event which is raised on mouseover at any part of editor including drop-down list.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.element to obtain a reference to the event target.</para>
		/// Use ui.editorInput to get a reference to the editor field.
		/// </summary>
		public const string MouseOver = "mouseover";
		/// <summary>
		/// Event which is raised on mouseout at any part of editor including drop-down list.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.element to obtain a reference to the event target.</para>
		/// Use ui.editorInput to get a reference to the editor field.
		/// </summary>
		public const string MouseOut = "mouseout";
		/// <summary>
		/// Event which is raised on keydown event.
		/// Return false in order to cancel key action.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// Use ui.key to obtain value of keyCode.
		/// </summary>
		public const string KeyDown = "keydown";
		/// <summary>
		/// Event which is raised on keypress event.
		/// Return false in order to cancel key action.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// Use ui.key to obtain value of keyCode.
		/// </summary>
		public const string KeyPress = "keypress";
		/// <summary>
		/// Event which is raised on keyup event.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// Use ui.key to obtain value of keyCode.
		/// </summary>
		public const string KeyUp = "keyup";
		/// <summary>
		/// Event which is raised before the editor value is changed.
		/// Return false in order to cancel change.
		/// It can be raised after loosing focus or on spin events.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.newValue to obtain the new value.</para>
		/// <para>Use ui.oldValue to obtain the old value.</para>
		/// Use ui.editorInput to obtain reference to the editor input.
		/// </summary>
		public const string ValueChanging = "valueChanging";
		/// <summary>
		/// Event which is raised after the editor value is changed. It can be raised after loosing focus or on spin events.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.newValue to obtain the new value.</para>
		/// <para>Use ui.originalValue to obtain the original value.</para>
		/// Use ui.editorInput to obtain reference to the editor input.
		/// </summary>
		public const string ValueChanged = "valueChanged";
		/// <summary>
		/// Event which is raised before rendering of the editor completes.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
		/// Use ui.element to get a reference to the editor element.
		/// </summary>
		public const string Rendering = "rendering";
		/// <summary>
		/// Event which is raised after rendering of the editor completes.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
		/// Use ui.element to get a reference to the editor element.
		/// </summary>
		public const string Rendered = "rendered";
	}

	/// <summary>
	/// Names of base client events exposed by all editor controls with text input.
	/// </summary>
	public abstract class BaseTextEditorClientEvents : BaseEditorClientEvents
	{
		/// <summary>
		/// Event which is raised after text in the editor was changed.
		/// It can be raised when keyUp event occurs, or when the clear button is clicked or when an item from a list is selected.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.text to obtain new text</para>
		/// Use ui.oldText to obtain the old text.
		/// </summary>
		public const string TextChanged = "textChanged";
	}

	/// <summary>
	/// Names of base client events exposed by all editor controls with drop down functionality.
	/// </summary>
	public abstract class BaseDropEditorClientEvents : BaseTextEditorClientEvents
	{
		/// <summary>
		/// Event which is raised when the drop down is opening.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.editorInput to obtain reference to the editable input</para>
		/// Use ui.list to obtain reference to the list contaier.
		/// </summary>
		public const string DropDownListOpening = "dropDownListOpening";
		/// <summary>
		/// Event which is raised after the drop down is opened.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.editorInput to obtain reference to the editable input</para>
		/// Use ui.list to obtain reference to the list contaier.
		/// </summary>
		public const string DropDownListOpened = "dropDownListOpened";
		/// <summary>
		/// Event which is raised when the drop down is closing.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.editorInput to obtain reference to the editable input</para>
		/// Use ui.list to obtain reference to the list contaier.
		/// </summary>
		public const string DropDownListClosing = "dropDownListClosing";
		/// <summary>
		/// Event which is raised after the drop down is closed.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.editorInput to obtain reference to the editable input</para>
		/// Use ui.list to obtain reference to the list contaier.
		/// </summary>
		public const string DropDownListClosed = "dropDownListClosed";
		/// <summary>
		/// Event which is raised when an item in the drop down list is being selected.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.editorInput to obtain reference to the editable input</para>
		/// <para>Use ui.list to obtain reference to the list contaier.</para>
		/// Use ui.item to obtain reference to the list item which is about to be selected.
		/// </summary>
		public const string DropDownItemSelecting = "dropDownItemSelecting";
		/// <summary>
		/// Event which is raised after an item in the drop down list is selected.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.editorInput to obtain reference to the editable input</para>
		/// <para>Use ui.list to obtain reference to the list contaier.</para>
		/// Use ui.item to obtain reference to the list item which is selected.
		/// </summary>
		public const string DropDownItemSelected = "dropDownItemSelected";
	}

	/// <summary>
	/// Names of client events exposed by the CheckBoxEditor.
	/// </summary>
	public class CheckBoxEditorClientEvents : BaseEditorClientEvents
	{
		/// <summary>
		/// Event which is raised before value in editor was changed.
		/// Return false in order to cancel change.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.newValue to obtain the new value.</para>
		/// <para>Use ui.newState to obtain the new state.</para>
		/// <para>Use ui.oldValue to obtain the old value.</para>
		/// <para>Use ui.oldState to obtain the old state.</para>
		/// <para>Use ui.element to obtain reference to the DOM element.</para>
		/// Use ui.editorInput obtain reference to the editor input.
		/// </summary>
		public new const string ValueChanging = "valueChanging";
		/// <summary>
		/// Event which is raised after value in editor was changed.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.newValue to obtain the new value.</para>
		/// <para>Use ui.newState to obtain the new state.</para>
		/// <para>Use ui.element to obtain reference to the DOM element.</para>
		/// Use ui.editorInput obtain reference to the editor input.
		/// </summary>
		public new const string ValueChanged = "valueChanged";
	}

	/// <summary>
	/// Names of client events exposed by the TextEditor.
	/// </summary>
	public class TextEditorClientEvents : BaseDropEditorClientEvents { }

	/// <summary>
	/// Names of client events exposed by the NumericEditor.
	/// </summary>
	public class NumericEditorClientEvents : TextEditorClientEvents { }

	/// <summary>
	/// Names of client events exposed by the PercentEditor.
	/// </summary>
	public class PercentEditorClientEvents : NumericEditorClientEvents { }

	/// <summary>
	/// Names of client events exposed by the CurrencyEditor.
	/// </summary>
	public class CurrencyEditorClientEvents : NumericEditorClientEvents { }

	/// <summary>
	/// Names of client events exposed by the MaskEditor.
	/// </summary>
	public class MaskEditorClientEvents : BaseTextEditorClientEvents { }

	/// <summary>
	/// Names of client events exposed by the DateEditor.
	/// </summary>
	public class DateEditorClientEvents : BaseTextEditorClientEvents { }

	/// <summary>
	/// Names of client events exposed by the DatePicker.
	/// </summary>
	public class DatePickerClientEvents : BaseTextEditorClientEvents
	{
		/// <summary>
		/// Event which is raised when the drop down is opening.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.editorInput to obtain reference to the editable input</para>
		/// Use ui.calendar to obtain a reference to jQuery UI date picker widget, used as a calendar from the igDatePicker.
		/// </summary>
		public const string DropDownListOpening = "dropDownListOpening";
		/// <summary>
		/// Event which is raised after the drop down is opened.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.editorInput to obtain reference to the editable input</para>
		/// Use ui.calendar to obtain a reference to jQuery UI date picker widget, used as a calendar from the igDatePicker.
		/// </summary>
		public const string DropDownListOpened = "dropDownListOpened";
		/// <summary>
		/// Event which is after when the drop down (calendar) is closed.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.editorInput to obtain reference to the editable input</para>
		/// Use ui.calendar to obtain a reference to jQuery UI date picker widget, used as a calendar from the igDatePicker.
		/// </summary>
		public const string DropDownListClosed = "dropDownListClosed";
		/// <summary>
		/// Event which is raised after a date selection in the calendar.
		/// Function takes arguments evt and ui.
		/// <para>Use ui.owner to obtain reference to igEditor.</para>
		/// <para>Use ui.dateFromPicker to obtain reference to the date object which is selected.</para>
		/// <para>Use ui.item to obtain a referece to the selected html element from the calendar.</para>
		/// Use ui.calendar to obtain a reference to jQuery UI date picker, used as a calendar from the igDatePicker.
		/// </summary>
		public const string ItemSelected = "itemSelected";
	}

	/// <summary>
	/// Names of client events exposed by editor such as TextEditor, PercentEditor, NumericEditor, CurrencyEditor, MaskEditor, DateEditor and DatePicker<br />
	/// <para><b>Note:</b> Not all events are applicable for every editor. Please reffer to the events API documentation of the specific control.</para>
	/// </summary>
	[Obsolete("It's recommended to use a control-specific class such as TextEditorClientEvents, NumericEditorClientEvents or DateEditorClientEvents for more acurate event listing.", false)]
	public class EditorClientEvents : TextEditorClientEvents { }
}