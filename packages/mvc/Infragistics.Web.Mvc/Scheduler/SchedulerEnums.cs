using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    #region enum SchedulerAgendaVisibilityType
    /// <summary>
    /// Specifies the scope of appointments that are displayed in a MonthView's AgendaView.
    /// </summary>
    public enum SchedulerAgendaVisibilityType
    {
        /// <summary>
        ///  Indicates that appointments for all days should be displayed in an AgendaView when it is a secondary view within a MonthView.
        /// </summary>
        AllApointments,
        /// <summary>
        ///  Indicates that only appointments for the day that is current selected in the associated MonthView should be displayed in an AgendaView that is associated with a MonthView as a secondary view.
        /// </summary>
        OnlyAppointmentsForSelectedMonthViewDay
    }
    #endregion

    #region enum SchedulerAppointmentMode
    /// <summary>
    /// Specifies the type of content displayed in a MonthView day.
    /// </summary>
    public enum SchedulerAppointmentMode
    {
        /// <summary>
        ///  Depending on the screen size, indicates square indicator mode for the appointment in the Month View, if scheduler size is larger than 768px, otherwise identifies horizontal one.
        /// </summary>
        Auto,
        /// <summary>
        ///  Indicates that a square indicator should be displayed.
        /// </summary>
        Indicator,
        /// <summary>
        ///  Indicates that the subject should be displayed.
        /// </summary>
        Detailed
    }
    #endregion

    #region enum SchedulerViewSplitOrientation
    /// <summary>
    /// Specifies the orientation, which determines whether the MonthView and AgendaView views are split vertically or horizontally. This option can be used when the AgendaView is displayed in the MonthView.
    /// </summary>
    public enum SchedulerViewSplitOrientation
    {
        /// <summary>
        /// Depending on the screen size, identifies vertical split if scheduler size is larger than 768px, otherwise identifies horizontal one.
        /// </summary>
        Auto,
        /// <summary>
        ///  Identifies a vertical split between the Scheduler's views.
        /// </summary>
        Vertical,
        /// <summary>
        ///  Identifies a horizontal split between the Scheduler's views.
        /// </summary>
        Horizontal
    }
    #endregion

    #region enum SchedulerViewMode
    /// <summary>
    /// Specifies the current view mode in the Scheduler. If this options is not defined, then the first defined view in the views property is taken.
    /// </summary>
    public enum SchedulerViewMode
    {
        /// <summary>
        /// Enables MonthView in the Scheduler.
        /// </summary>
        MonthView,
        /// <summary>
        /// Enables AgendaView in the Scheduler.
        /// </summary>
        AgendaView,
        /// <summary>
        /// Enables WeekView in the Scheduler.
        /// </summary>
        WeekView
    }
    #endregion

    #region enum SchedulerWorkingHoursDisplayMode
    /// <summary>
    /// Working days and hours. You can configure this view to display only working hours or all 24 hours.
    /// </summary>
    public enum SchedulerWorkingHoursDisplayMode
    {
        /// <summary>
        /// Specify only working hours to be displayed.
        /// </summary>
        WorkingHoursOnly,
        /// <summary>
        /// Specify all 24 hours to be displayed.
        /// </summary>
        WorkingHoursAndNonWorkingHours
    }
    #endregion

    #region enum SchedulerTimeSlotInterval
    /// <summary>
    /// Time slot duration. Configure the time slots' duration.
    /// </summary>
    public enum SchedulerTimeSlotInterval
    {
        /// <summary>
        /// Set five minutes time slot duration per hour.
        /// </summary>
        FiveMuntes,
        /// <summary>
        /// Set six minutes time slot duration per hour.
        /// </summary>
        SixMinutes,
        /// <summary>
        /// Set ten minutes time slot duration per hour.
        /// </summary>
        TenMinutes,
        /// <summary>
        /// Set fifteen minutes time slot duration per hour.
        /// </summary>
        FifteenMinutes,
        /// <summary>
        /// Set thirty minutes time slot duration per hour.
        /// </summary>
        ThirtyMinutes,
        /// <summary>
        /// Set sixty minutes time slot duration per hour.
        /// </summary>
        SixtyMinutes
    }
    #endregion

    #region enum SchedulerWeekViewDisplayMode
    /// <summary>
    /// Display mode. The week view can be configured to show all 7 week days or only the days configured as working days.
    /// </summary>
    public enum SchedulerWeekViewDisplayMode
    {
        /// <summary>
        /// specifies all days to be listed into view.
        /// </summary>
        WorkingDaysOnly,
        /// <summary>
        /// specifies only configured working days to be listed into view.
        /// </summary>
        All7Days
    }
    #endregion

    /// <summary>
    /// Color scheme. It is used to highlight the activities associated with this resource.
    /// </summary>
    #region enum SchedulerResourceColorScheme
    public enum SchedulerResourceColorScheme
    {
        /// <summary>
        /// Represents #7446B9 color.
        /// </summary>
        Grape,
        /// <summary>
        /// Represents #DC3F76 color.
        /// </summary>
        Funchsia,
        /// <summary>
        /// Represents #F96232 color.
        /// </summary>
        Pumpkin,
        /// <summary>
        /// Represents #439C47 color.
        /// </summary>
        Leafy,
        /// <summary>
        /// Represents #2BBAEA color.
        /// </summary>
        Skye,
        /// <summary>
        /// Represents #795548 color.
        /// </summary>
        Chocolate,
        /// <summary>
        /// Represents #9FB328 color.
        /// </summary>
        Lime,
        /// <summary>
        /// Represents #FF9800 color.
        /// </summary>
        Sunflower,
        /// <summary>
        /// Represents #2E9CA6 color.
        /// </summary>
        Teal,
        /// <summary>
        /// Represents #9FB328 color.
        /// </summary>
        Indigo,
        /// <summary>
        /// Represents #EB473F color.
        /// </summary>
        Strawberry,
        /// <summary>
        /// Represents #747682 color.
        /// </summary>
        Stone
    }
    #endregion
}