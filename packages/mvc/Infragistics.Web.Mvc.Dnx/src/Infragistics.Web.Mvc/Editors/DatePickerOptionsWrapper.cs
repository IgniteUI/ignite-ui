#region using
using System;
using System.Text;
using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Html;
#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="DatePickerOptions"/> model.
	/// </summary>
	public class DatePickerOptionsWrapper
	{
		#region Properties

		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public DatePickerOptions Model { get; set; }

		/// <summary>
		/// Helper class.
		/// </summary>
		internal HtmlHelper _helper;

		#endregion

		#region Constructor

		/// <summary>
		/// DatePickerOptionsWrapper constructor.
		/// </summary>
		/// <param name="model">The model</param>
		/// <param name="helper">Helper class</param>
		public DatePickerOptionsWrapper(DatePickerOptions model)
		{
			this.Model = model;
		}

		#endregion

		#region Setters

		#region Default, Min and Max days
		/// <summary>
		/// <see cref="DatePickerOptions.DefaultDate"/>
		/// </summary>
		/// <param name="defaultDate"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper DefaultDate(string defaultDate)
		{
			this.Model.DefaultDate = defaultDate;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.MinDate" />
		/// </summary>
		/// <param name="minDate"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper MinDate(string minDate)
		{
			this.Model.MinDate = minDate;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.MaxDate"/>
		/// </summary>
		/// <param name="maxDate"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper MaxDate(string maxDate)
		{
			this.Model.MaxDate = maxDate;
			return this;
		}
		#endregion

		#region Week
		/// <summary>
		/// <see cref="DatePickerOptions.FirstDay"/>
		/// </summary>
		/// <param name="firstDay"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper FirstDay(FirstWeekDay? firstDay)
		{
			this.Model.FirstDay = firstDay;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.ShowWeek"/>
		/// </summary>
		/// <param name="showWeek"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ShowWeek(bool? showWeek)
		{
			this.Model.ShowWeek = showWeek;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.WeekHeader"/>
		/// </summary>
		/// <param name="weekHeader"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper WeekHeader(string weekHeader)
		{
			this.Model.WeekHeader = weekHeader;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.DayNamesMin"/>
		/// </summary>
		/// <param name="dayNamesMin"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper DayNamesMin(List<string> dayNamesMin)
		{
			this.Model.DayNamesMin = dayNamesMin;
			return this;
		}
		#endregion

		#region Month

		/// <summary>
		/// <see cref="DatePickerOptions.ShowOtherMonths"/>
		/// </summary>
		/// <param name="showOtherMonths"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ShowOtherMonths(bool? showOtherMonths)
		{
			this.Model.ShowOtherMonths = showOtherMonths;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.SelectOtherMonths"/>
		/// </summary>
		/// <param name="selectOtherMonths"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper SelectOtherMonths(bool? selectOtherMonths)
		{
			this.Model.SelectOtherMonths = selectOtherMonths;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.HideIfNoPrevNext"/>
		/// </summary>
		/// <param name="hideIfNoPrevNext"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper HideIfNoPrevNext(bool? hideIfNoPrevNext)
		{
			this.Model.HideIfNoPrevNext = hideIfNoPrevNext;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.PrevText"/>
		/// </summary>
		/// <param name="prevText"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper PrevText(string prevText)
		{
			this.Model.PrevText = prevText;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.NextText"/>
		/// </summary>
		/// <param name="nextText"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper NextText(string nextText)
		{
			this.Model.NextText = nextText;
			return this;
		}
		#endregion

		#region Multiple months

		/// <summary>
		/// <see cref="DatePickerOptions.NumberOfMonths"/>
		/// </summary>
		/// <param name="numberOfMonths"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper NumberOfMonths(List<int> numberOfMonths)
		{
			this.Model.NumberOfMonths = numberOfMonths;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.StepMonths"/>
		/// </summary>
		/// <param name="stepMonths"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper StepMonths(int? stepMonths)
		{
			this.Model.StepMonths = stepMonths;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.ShowCurrentAtPos"/>
		/// </summary>
		/// <param name="showCurrentAtPos"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ShowCurrentAtPos(int? showCurrentAtPos)
		{
			this.Model.ShowCurrentAtPos = showCurrentAtPos;
			return this;
		}
		#endregion

		#region Month and year drop downs

		/// <summary>
		/// <see cref="DatePickerOptions.ChangeMonth"/>
		/// </summary>
		/// <param name="changeMonth"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ChangeMonth(bool? changeMonth)
		{
			this.Model.ChangeMonth = changeMonth;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.MonthNamesShort"/>
		/// </summary>
		/// <param name="monthNamesShort"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper MonthNamesShort(List<string> monthNamesShort)
		{
			this.Model.MonthNamesShort = monthNamesShort;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.ChangeYear"/>
		/// </summary>
		/// <param name="changeYear"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ChangeYear(bool? changeYear)
		{
			this.Model.ChangeYear = changeYear;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.YearRange"/>
		/// </summary>
		/// <param name="yearRange"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper YearRange(string yearRange)
		{
			this.Model.YearRange = yearRange;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.YearSuffix"/>
		/// </summary>
		/// <param name="yearSuffix"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper YearSuffix(string yearSuffix)
		{
			this.Model.YearSuffix = yearSuffix;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.ShowMonthAfterYear"/>
		/// </summary>
		/// <param name="showMonthAfterYear"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ShowMonthAfterYear(bool? showMonthAfterYear)
		{
			this.Model.ShowMonthAfterYear = showMonthAfterYear;
			return this;
		}
		#endregion

		#region Button Panel

		/// <summary>
		/// <see cref="DatePickerOptions.ShowButtonPanel"/>
		/// </summary>
		/// <param name="showButtonPanel"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ShowButtonPanel(bool? showButtonPanel)
		{
			this.Model.ShowButtonPanel = showButtonPanel;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.GoToCurrent"/> 
		/// </summary>
		/// <param name="goToCurrent"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper GoToCurrent(bool? goToCurrent)
		{
			this.Model.GoToCurrent = goToCurrent;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.CurrentText"/>
		/// </summary>
		/// <param name="currentText"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper CurrentText(string currentText)
		{
			this.Model.CurrentText = currentText;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.CloseText"/>
		/// </summary>
		/// <param name="closeText"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper CloseText(string closeText)
		{
			this.Model.CloseText = closeText;
			return this;
		}
		#endregion

		#region Animation

		/// <summary>
		/// <see cref="DatePickerOptions.ShowAnim"/>
		/// </summary>
		/// <param name="showAnim"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ShowAnim(AnimationEffect? showAnim)
		{
			this.Model.ShowAnim = showAnim;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.ShowOptions"/>
		/// </summary>
		/// <param name="showOptions"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ShowOptions(IDictionary<string, object> showOptions)
		{
			this.Model.ShowOptions = showOptions;
			return this;
		}

		/// <summary>
		/// <see cref="DatePickerOptions.ShowOptions"/>
		/// </summary>
		/// <param name="showOptions"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper ShowOptions(object showOptions)
		{
			this.Model.ShowOptions = HtmlHelper.AnonymousObjectToHtmlAttributes(showOptions);
			return this;
		}
		#endregion

		#region Misc

		/// <summary>
		/// <see cref="DatePickerOptions.IsRTL"/>
		/// </summary>
		/// <param name="isRTL"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper IsRTL(bool? isRTL)
		{
			this.Model.IsRTL = isRTL;
			return this;
		}
		#endregion

		#region Events

		/// <summary>
		/// <see cref="ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
		public DatePickerOptionsWrapper AddClientEvent(string eventName, string jsFunction)
		{
			this.Model.AddClientEvent(eventName, jsFunction);
			return this;
		}
		#endregion

		#endregion
	}
}