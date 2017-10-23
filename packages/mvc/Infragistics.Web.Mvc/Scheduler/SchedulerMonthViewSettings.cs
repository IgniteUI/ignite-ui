using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// SchedulerMonthViewSettings model
    /// </summary>
    public class SchedulerMonthViewSettings : ModelBase
    {
        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public SchedulerMonthViewSettings() { }
        #endregion

        #region Properties
        /// <summary>
        /// Gets and sets the scope of appointments that are displayed in a MonthView's AgendaView.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is <see cref="SchedulerAgendaVisibilityType.AllApointments"/></p>
        /// </remarks>
        public SchedulerAgendaVisibilityType? AgendaVisibilityType
        {
            get { return GetStringEnum<SchedulerAgendaVisibilityType>("agendaVisibilityType"); }
            set { SetStringEnum<SchedulerAgendaVisibilityType>("agendaVisibilityType", value); }
        }

        /// <summary>
        /// Gets and sets the type of content displayed in a MonthView day.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is <see cref="SchedulerAppointmentMode.Auto" /></p>
        /// </remarks>
        public SchedulerAppointmentMode? AppointmentMode
        {
            get { return GetStringEnum<SchedulerAppointmentMode>("appointmentMode"); }
            set { SetStringEnum<SchedulerAppointmentMode>("appointmentMode", value); }
        }

        /// <summary>
        /// Gets and sets he orientation, which determines whether the MonthView and AgendaView views are split vertically or horizontally. This option can be used when the AgendaView is displayed in the MonthView.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is <see cref="SchedulerViewSplitOrientation.Auto"/></p>
        /// </remarks>
        public SchedulerViewSplitOrientation? ViewSplitOrientation
        {
            get { return GetStringEnum<SchedulerViewSplitOrientation>("viewSplitOrientation"); }
            set { SetStringEnum<SchedulerViewSplitOrientation>("viewSplitOrientation", value); }
        }

        /// <summary>
        /// Gets and sets the visibility of an AgendaView in a MonthView. 
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'false'</p>
        /// </remarks>
        public bool? AgendaVisible
        {
            get { return GetBool("isAgendaVisible"); }
            set { SetBool("isAgendaVisible", value); }
        }

        /// <summary>
        /// Gets and sets the visibility of the horizontal separators between weeks in the MonthView.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? HorizontalSeparatorVisible
        {
            get { return GetBool("isHorizontalSeparatorVisible"); }
            set { SetBool("isHorizontalSeparatorVisible", value); }
        }

        /// <summary>
        /// Gets and sets the visibility of the days from the next month that occur in the last week of a given month.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? NextMonthShown
        {
            get { return GetBool("isNextMonthShown"); }
            set { SetBool("isNextMonthShown", value); }
        }

        /// <summary>
        /// Gets and sets the visibility of the days from the previous month that occur in the first week of a given month.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? PreviousMonthShown
        {
            get { return GetBool("isPreviousMonthShown"); }
            set { SetBool("isPreviousMonthShown", value); }
        }

        /// <summary>
        /// Gets and sets the visibility of the vertical separators between days of the week in a MonthView.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'false'</p>
        /// </remarks>
        public bool? VerticalSeparatorVisible
        {
            get { return GetBool("isVerticalSeparatorVisibile"); }
            set { SetBool("isVerticalSeparatorVisibile", value); }
        }

        /// <summary>
        /// Gets and sets the visibility of the weekday names in MonthView.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? WeekdayVisible
        {
            get { return GetBool("isWeekdayVisible"); }
            set { SetBool("isWeekdayVisible", value); }
        }

        /// <summary>
        /// Gets and sets the visibility of the week numbers in a MonthView.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'false'</p>
        /// </remarks>
        public bool? WeekNumberVisible
        {
            get { return GetBool("isWeekNumberVisible"); }
            set { SetBool("isWeekNumberVisible", value); }
        }
        #endregion
    }
}