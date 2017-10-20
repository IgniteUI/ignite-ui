using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Scheduler
{
    /// <summary>
    /// SchedulerDayViewSettings model
    /// </summary>
    public class SchedulerDayViewSettings : ModelBase
    {
        #region Constructors

        /// <summary>
        /// Default constructor
        /// </summary>
        public SchedulerDayViewSettings() { }
        #endregion

        #region Properties

        /// <summary>
        /// Gets and sets how days have to be shown in day view mode.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 1</p>
        /// </remarks>
        public string DayViewNumberOfDays
        {
            get { return GetString("dayViewNumberOfDays"); }
            set { SetString("dayViewNumberOfDays", value); }
        }

        /// <summary>
        /// Gets and sets the time slot per hour, for every day into week view.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is <see cref="SchedulerTimeSlotInterval.ThirtyMinutes"/></p>
        /// </remarks>
        public SchedulerTimeSlotInterval? TimeSlotInterval
        {
            get { return GetStringEnum<SchedulerTimeSlotInterval>("timeSlotInterval"); }
            set { SetCamelizedStringEnum<SchedulerTimeSlotInterval>("timeSlotInterval", value); }
        }
        #endregion
    }
}