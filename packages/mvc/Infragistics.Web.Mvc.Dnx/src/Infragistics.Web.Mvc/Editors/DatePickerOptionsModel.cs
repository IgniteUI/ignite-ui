#region using
using System;

using System.Text;

using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Options applied to the date editor calendar, using <see href="http://api.jqueryui.com/datepicker/">jQuery datepicker API</see>.
	/// </summary>
	public class DatePickerOptions : ModelWidgetBase
	{
		public DatePickerOptions() { }

		#region Default, Min and Max days

		/// <summary>
		/// Set the date to highlight on first opening if the field is blank.
		/// Relative date that contains value and period pairs; valid periods are "y" for years, "m" for months, "w" for weeks, and "d" for days.
		/// For example, "+1m +7d" represents one month and seven days from today.
		/// </summary>
		public string DefaultDate
		{
			get { return this.GetString("defaultDate"); }
			set { this.SetString("defaultDate", value); }
		}
		/// <summary>
		/// The minimum selectable date.
		/// Relative date that contains value and period pairs; valid periods are "y" for years, "m" for months, "w" for weeks, and "d" for days.
		/// For example, "+1m +7d" represents one month and seven days from today.
		/// </summary>
		public string MinDate
		{
			get { return this.GetString("minDate"); }
			set { this.SetString("minDate", value); }
		}
		/// <summary>
		/// The maximum selectable date.
		/// Relative date that contains value and period pairs; valid periods are "y" for years, "m" for months, "w" for weeks, and "d" for days.
		/// For example, "+1m +7d" represents one month and seven days from today.
		/// </summary>
		public string MaxDate
		{
			get { return this.GetString("maxDate"); }
			set { this.SetString("maxDate", value); }
		}
		#endregion

		#region Week

		/// <summary>
		/// Set the first day of the week using the following <see cref="FirstWeekDay">days</see> enumeration.
		/// </summary>
		public FirstWeekDay? FirstDay
		{
			get { return (FirstWeekDay?)GetInt("firstDay"); }
			set { SetInt("firstDay", (int?)value); }
		}
		/// <summary>
		/// When true, a column is added to show the week of the year. If the calculateWeek handler is defined, it determines how the week of the year is calculated.
		/// </summary>
		public bool? ShowWeek
		{
			get { return this.GetBool("showWeek"); }
			set { this.SetBool("showWeek", value); }
		}
		/// <summary>
		/// The text to display for the week of the year column heading. Use the <see cref="DatePickerOptions.ShowWeek">showWeek</see> option to display this column.
		/// </summary>
		public string WeekHeader
		{
			get { return this.GetString("weekHeader"); }
			set { this.SetString("weekHeader", value); }
		}
		/// <summary>
		/// The list of minimised day names, starting from Sunday, for use as column headers within the datepicker.
		/// </summary>
		public List<string> DayNamesMin
		{
			get { return this.GetIEnumerable<List<string>>("dayNamesMin"); }
			set { this.SetIEnumerable<List<string>>("dayNamesMin", value); }
		}
		#endregion

		#region Month

		/// <summary>
		/// Whether to display dates in other months (non-selectable) at the start or end of the current month.
		/// To make these days selectable use the <see cref="DatePickerOptions.SelectOtherMonths">SelectOtherMonths</see> option.
		/// </summary>
		public bool? ShowOtherMonths
		{
			get { return this.GetBool("showOtherMonths"); }
			set { this.SetBool("showOtherMonths", value); }
		}
		/// <summary>
		/// Whether days in other months shown before or after the current month are selectable.
		/// This only applies if the <see cref="DatePickerOptions.ShowOtherMonths">ShowOtherMonths</see> option is set to true.
		/// </summary>
		public bool? SelectOtherMonths
		{
			get { return this.GetBool("selectOtherMonths"); }
			set { this.SetBool("selectOtherMonths", value); }
		}
		/// <summary>
		/// Normally the previous and next links are disabled when not applicable.
		/// You can hide them altogether by setting this attribute to true.
		/// </summary>
		public bool? HideIfNoPrevNext
		{
			get { return this.GetBool("hideIfNoPrevNext"); }
			set { this.SetBool("hideIfNoPrevNext", value); }
		}
		/// <summary>
		/// The text to display for the previous month link. With the standard ThemeRoller styling, this value is replaced by an icon.
		/// </summary>
		public string PrevText
		{
			get { return this.GetString("prevText"); }
			set { this.SetString("prevText", value); }
		}
		/// <summary>
		/// The text to display for the next month link. With the standard ThemeRoller styling, this value is replaced by an icon.
		/// </summary>
		public string NextText
		{
			get { return this.GetString("nextText"); }
			set { this.SetString("nextText", value); }
		}
		#endregion

		#region Multiple months

		/// <summary>
		/// The number of months to show at once.
		/// </summary>
		public List<int> NumberOfMonths
		{
			get { return this.GetIEnumerable<List<int>>("numberOfMonths"); }
			set { this.SetIEnumerable<List<int>>("numberOfMonths", value); }
		}

		/// <summary>
		/// Set how many months to move when clicking the previous/next links.
		/// </summary>
		public int? StepMonths
		{
			get { return this.GetInt("stepMonths"); }
			set { this.SetInt("stepMonths", value); }
		}
		/// <summary>
		/// When displaying multiple months via the <see cref="DatePickerOptions.NumberOfMonths">NumberOfMonths</see> option,
		/// the showCurrentAtPos option defines which position to display the current month in.
		/// </summary>
		public int? ShowCurrentAtPos
		{
			get { return this.GetInt("showCurrentAtPos"); }
			set { this.SetInt("showCurrentAtPos", value); }
		}
		#endregion

		#region Month and year drop downs

		/// <summary>
		/// Whether the month should be rendered as a dropdown instead of text.
		/// </summary>
		public bool? ChangeMonth
		{
			get { return this.GetBool("changeMonth"); }
			set { this.SetBool("changeMonth", value); }
		}
		/// <summary>
		/// The list of abbreviated month names, as used in the month header on each datepicker.
		/// </summary>
		public List<string> MonthNamesShort
		{
			get { return this.GetIEnumerable<List<string>>("monthNamesShort"); }
			set { this.SetIEnumerable<List<string>>("monthNamesShort", value); }
		}
		/// <summary>
		/// Whether the year should be rendered as a dropdown instead of text.
		/// Use the <see cref="DatePickerOptions.YearRange">YearRange</see> option to control which years are made available for selection.
		/// </summary>
		public bool? ChangeYear
		{
			get { return this.GetBool("changeYear"); }
			set { this.SetBool("changeYear", value); }
		}
		/// <summary>
		/// The range of years displayed in the year drop-down:
		/// either relative to today's year ("-nn:+nn"), relative to the currently selected year ("c-nn:c+nn"), absolute ("nnnn:nnnn"),
		/// or combinations of these formats ("nnnn:-nn").
		/// Note that this option only affects what appears in the drop-down, to restrict which dates may be selected use the <see cref="DatePickerOptions.MinDate">MinDate</see> and/or <see cref="DatePickerOptions.MaxDate">MaxDate</see> options.
		/// </summary>
		public string YearRange
		{
			get { return this.GetString("yearRange"); }
			set { this.SetString("yearRange", value); }
		}
		/// <summary>
		/// Additional text to display after the year in the month headers.
		/// </summary>
		public string YearSuffix
		{
			get { return this.GetString("yearSuffix"); }
			set { this.SetString("yearSuffix", value); }
		}
		/// <summary>
		/// Whether to show the month after the year in the header.
		/// </summary>
		public bool? ShowMonthAfterYear
		{
			get { return this.GetBool("showMonthAfterYear"); }
			set { this.SetBool("showMonthAfterYear", value); }
		}
		#endregion

		#region Button Panel
		/// <summary>
		/// Whether to display a button pane underneath the calendar. The button pane contains two buttons, a Today button that links to the current day, and a Done button that closes the datepicker.
		/// The buttons' text can be customized using the <see cref="DatePickerOptions.CurrentText">CurrentText</see> and <see cref="DatePickerOptions.CloseText">CloseText</see> options respectively.
		/// </summary>
		public bool? ShowButtonPanel
		{
			get { return this.GetBool("showButtonPanel"); }
			set { this.SetBool("showButtonPanel", value); }
		}
		/// <summary>
		/// When true, the current day link moves to the currently selected date instead of today.
		/// </summary>
		public bool? GoToCurrent
		{
			get { return this.GetBool("gotoCurrent "); }
			set { this.SetBool("gotoCurrent ", value); }
		}
		/// <summary>
		/// The text to display for the current day link. Use the <see cref="DatePickerOptions.ShowButtonPanel">ShowButtonPanel</see> option to display this button.
		/// </summary>
		public string CurrentText
		{
			get { return this.GetString("currentText"); }
			set { this.SetString("currentText", value); }
		}
		/// <summary>
		/// The text to display for the close link. Use the <see cref="DatePickerOptions.ShowButtonPanel">ShowButtonPanel</see> option to display this button.
		/// </summary>
		public string CloseText
		{
			get { return this.GetString("closeText"); }
			set { this.SetString("closeText", value); }
		}
		#endregion

		#region Animation

		/// <summary>
		/// The name of the animation used to show and hide the datepicker. Use one of the following <see cref="AnimationEffect">animation effects</see>.
		/// </summary>
		public AnimationEffect? ShowAnim
		{
			get { return this.GetStringEnum<AnimationEffect>("showAnim"); }
			set { this.SetCamelizedStringEnum<AnimationEffect>("showAnim", value); }
		}
		/// <summary>
		/// Additional properties for the provided <see cref="DatePickerOptions.ShowAnim">animation</see>.
		/// </summary>
		public IDictionary<string, object> ShowOptions
		{
			get { return this.GetValue<IDictionary<string, object>>("showOptions"); }
			set { this.SetValue<IDictionary<string, object>>("showOptions", value); }
		}
		#endregion

		#region Misc

		/// <summary>
		/// Whether the current language is drawn from right to left.
		/// </summary>
		public bool? IsRTL
		{
			get { return this.GetBool("isRTL"); }
			set { this.SetBool("isRTL", value); }
		}
		#endregion

	}
}