using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    #region EditorDropDownOrientation
    /// <summary>
    /// Specifies the drop down list orientation
    /// </summary>
    public enum EditorDropDownOrientation
    {
        /// <summary>
        /// Calculate orientation depending on editor position
        /// </summary>
        Auto,
        /// <summary>
        /// Top orientation
        /// </summary>
        Top,
        /// <summary>
        /// Bottom orientation
        /// </summary>
        Bottom
    }
    #endregion

	#region MaskEditorDataMode
	/// <summary>
	/// Specifies the data mode of the MaskEditor widget.
	/// </summary>
	public enum MaskEditorDataMode
	{

		/// <summary>
		/// All text including all prompts and literal characters. Default.
		/// </summary>
		AllText,
		/// <summary>
		/// Raw text only. No prompts and no literal characters.
		/// </summary>
		RawText,

		/// <summary>
		/// Raw text with required prompts. No optional prompts and no literal characters.
		/// </summary>
		RawTextWithRequiredPrompts,

		/// <summary>
		/// Raw text with required and optional prompts. No literal characters.
		/// </summary>
		RawTextWithAllPrompts,

		/// <summary>
		/// Raw text with literal characters. No prompts.
		/// </summary>
		RawTextWithLiterals,

		/// <summary>
		/// Raw text with required prompts and literal characters. No optional prompts.
		/// </summary>
		RawTextWithRequiredPromptsAndLiterals
	}
	#endregion

	#region DateEditorDataMode
	/// <summary>
	/// Specifies the data mode of DateEditor and DatePicker widgets.
	/// </summary>
	public enum DateEditorDataMode
	{
		/// <summary>
		/// The value method returns a Date object. When this mode is set the value sent to the server on submit is serialized as ISO 8061 string with local time and zone values by default.
		/// The EnableUTCDates option can be used to output a UTC ISO string instead.
		/// <para>
		/// For example 10:00 AM from a client with local offset of 5 hours ahead of GMT will be serialized as:
		/// <para>
		/// "2016-11-11T10:00:00+05:00"
		/// </para>
		/// </para>
		/// Note: That is used as default.
		/// </summary>
		Date,

		/// <summary>
		/// The "text" in edit mode (focus) format (pattern) is used to be send to the server and is returned from the value() method (returns a string object).
		/// </summary>
		EditModeText,

		/// <summary>
		/// The "text" in display mode (no focus) format (pattern) is used to be send to the server and is returned from the value() method (returns a string object).
		/// </summary>
		DisplayModeText
	}
	#endregion

	#region NumericEditorDataMode
	/// <summary>
	/// Specifies the data mode of NumericEditor, CurrencyEditor and PercentEditor widgets.
	/// </summary>
	public enum NumericEditorDataMode
	{

		/// <summary>
		/// The numeric value with limits of double is used by the get/set value() method.
		/// </summary>
		Double,
		/// <summary>
		/// The numeric value with limits of float is used by the get/set value() method.
		/// </summary>
		Float,

		/// <summary>
		/// The numeric value with limits of decimal is used by the get/set value() method.
		/// </summary>
		Decimal,

		/// <summary>
		/// The numeric value with limits of long is used by the get/set value() method.
		/// </summary>
		Long,

		/// <summary>
		/// The numeric value with limits of ulong is used by the get/set value() method.
		/// </summary>
		ULong,

		/// <summary>
		/// The numeric value with limits of ulong is used by the get/set value() method.
		/// </summary>
		Int,

		/// <summary>
		/// The numeric value with limits of int is used by the get/set value() method.
		/// </summary>
		UInt,

		/// <summary>
		/// The numeric value with limits of short is used by the get/set value() method.
		/// </summary>
		Short,

		/// <summary>
		/// The numeric value with limits of ushort is used by the get/set value() method.
		/// </summary>
		UShort,

		/// <summary>
		/// The numeric value with limits of sbyte is used by the get/set value() method.
		/// </summary>
		SByte,

		/// <summary>
		/// The numeric value with limits of byte is used by the get/set value() method.
		/// </summary>
		Byte
	}
	#endregion

	#region TextEditorButtonType
	/// <summary>
	/// Specifies the type of the buttons rendered by the TextEditor widgets.
	/// </summary>
	public enum TextEditorButtonType
	{
		/// <summary>
		/// No buttons are rendered
		/// </summary>
		None,

		/// <summary>
		/// Drop-down button is rendered on right side of editor.
		/// Note: if application uses direction:rtl, then button is rendered on left side.
		/// </summary>
		DropDown,

		/// <summary>
		/// Spin buttons are rendered on right side of editor.
		/// Note: if application uses direction:rtl, then buttons are rendered on left side.
		/// </summary>
		Spin,

		/// <summary>
		/// Drop-down and spin buttons are rendered on right side of editor.
		/// Note: if application uses direction:rtl, then buttons are rendered on left side.
		/// </summary>
		DropDownAndSpin,

		/// <summary>
		/// Clear-value button is rendered on right side of editor.
		/// Note: if application uses direction:rtl, then button is rendered on left side.
		/// </summary>
		Clear,

		/// <summary>
		/// Clear-value and spin buttons are rendered on right side of editor.
		/// Note: if application uses direction:rtl, then buttons are rendered on left side.
		/// </summary>
		ClearAndSpin,
        /// <summary>
        /// Drop-down and spin buttons are rendered on right side of editor
        /// Note: if application uses direction:rtl, then buttons are rendered on left side.
        /// </summary>
        DropDownAndClear
	}
	#endregion

	#region TextEditorTextAlignment
	/// <summary>
	/// Specifies the text alignment in the TextEditor widget.
	/// </summary>
	public enum TextEditorTextAlignment
	{
		/// <summary>
		/// The text is aligned to left.
		/// </summary>
		Left,

		/// <summary>
		/// The text is aligned to right.
		/// </summary>
		Right,

		/// <summary>
		/// The text is aligned to center.
		/// </summary>		
		Center
	}
	#endregion

	#region TextEditorSelectionOnFocus
	/// <summary>
    /// Set the action when the editor gets focused. The default value is selectAll.
	/// </summary>
	public enum TextEditorSelectionOnFocus
	{
		/// <summary>
		/// All text is selected.
		/// </summary>
		SelectAll = 0,

		/// <summary>
		/// No text is selected and caret position is set to the beginning of text.
		/// </summary>
		AtStart = 1,

		/// <summary>
		/// No text is selected and caret position is set to the end of text.
		/// </summary>
		AtEnd = 2,

		/// <summary>
		/// The default behavior of browser is used.
		/// </summary>
		BrowserDefault = 3
	}
	#endregion

	#region NumericEditorScientificFormat
	/// <summary>
	/// Specifies the ScientificFormat option's posible values.
	/// </summary>
	public enum NumericEditorScientificFormat
	{
		/// <summary>
		/// The symbol "E" is used.
		/// </summary>
		E = 1,

		/// <summary>
		/// The symbol "E" is used and the "+" sign is used for positive powers.
		/// </summary>
		EPlus = 2,

		/// <summary>
		/// The symbol "e" is used.
		/// </summary>
		e = 3,

		/// <summary>
		/// The symbol "e" is used and the "+" sign is used for positive powers.
		/// </summary>
		ePlus = 4
	}
	#endregion

    #region CheckBoxEditorSize
    /// <summary>
    /// Specifies the data mode of the CheckBoxEditor widget.
    /// </summary>
    public enum CheckBoxEditorSize
    {
        /// <summary>
        /// Applies normal size styling. Default.
        /// </summary>
        Normal = 0,

        /// <summary>
        /// Applies very small size styling.
        /// </summary>
        VerySmall = 1,

        /// <summary>
        /// Applies small size styling.
        /// </summary>
        Small = 2,

        /// <summary>
        /// Applies large size styling.
        /// </summary>
        Large = 3
    }
	#endregion

	#region AnimationEffect
	/// <summary>
	/// jQuery UI animation effects
	/// </summary>
	public enum AnimationEffect
	{
		/// <summary>
		/// Show calendar by stretching it from top-left to the bottom-right. (default)
		/// </summary>
		Show,
		/// <summary>
		/// The fade effect hides or shows an element by fading it.
		/// </summary>
		Fade,
		/// <summary>
		/// The blind effect hides or shows an element by wrapping the element in a container, and “pulling the blinds”
		/// </summary>
		Blind,
		/// <summary>
		/// The bounce effect bounces an element. When used with hide or show, the last or first bounce will also fade in/out.
		/// </summary>
		Bounce,
		/// <summary>
		/// The clip effect will hide or show an element by clipping the element vertically or horizontally.
		/// </summary>
		Clip,
		/// <summary>
		/// The drop effect hides or shows an element fading in/out and sliding in a direction.
		/// </summary>
		Drop,
		/// <summary>
		/// The explode effect hides or shows an element by splitting it into pieces.
		/// </summary>
		Explode,
		/// <summary>
		/// The fold effect hides or shows an element by folding it.
		/// </summary>
		Fold,
		/// <summary>
		/// The highlight effect hides or shows an element by animating its background color first.
		/// </summary>
		Highlight,
		/// <summary>
		/// Creates a puff effect by scaling the element up and hiding it at the same time.
		/// </summary>
		Puff,
		/// <summary>
		/// The pulsate effect hides or shows an element by pulsing it in or out.
		/// </summary>
		Pulsate,
		/// <summary>
		/// Shrink or grow an element by a percentage factor.
		/// </summary>
		Scale,
		/// <summary>
		/// Shakes the element multiple times, vertically or horizontally.
		/// </summary>
		Shake,
		/// <summary>
		/// Resize an element to a specified width and height.
		/// </summary>
		Size,
		/// <summary>
		/// Slides up the element out of the viewport.
		/// </summary>
		Slide,
		/// <summary>
		/// Slides down the element out of the viewport.
		/// </summary>
		SlideDown
	}
	#endregion AnimationEffect

	#region FirstWeekDay
	/// <summary>
	/// Defines first day of the week.
	/// </summary>
	public enum FirstWeekDay
	{
		/// <summary>
		/// Sunday is the first week day.
		/// </summary>
		Sunday = 0,
		/// <summary>
		/// Monday is the first week day.
		/// </summary>
		Monday = 1,
		/// <summary>
		/// Tuesday is the first week day.
		/// </summary>
		Tuesday = 2,
		/// <summary>
		/// Wednesday is the first week day.
		/// </summary>
		Wednesday = 3,
		/// <summary>
		/// Thursday is the first week day.
		/// </summary>
		Thursday = 4,
		/// <summary>
		/// Friday is the first week day.
		/// </summary>
		Friday = 5,
		/// <summary>
		/// Saturday is the first week day.
		/// </summary>
		Saturday = 6
	}
	#endregion FirstWeekDay
}