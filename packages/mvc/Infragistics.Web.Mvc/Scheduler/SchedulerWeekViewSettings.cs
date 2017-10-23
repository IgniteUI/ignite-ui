using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Scheduler
{
    /// <summary>
    /// SchedulerWeekViewSettings model
    /// </summary>
    public class SchedulerWeekViewSettings : ModelBase
    {
        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public SchedulerWeekViewSettings() {}
        #endregion

        #region Properties
        /// <summary>
        /// Gets and sets the display mode of the days represented into week view.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is <see cref="SchedulerWeekViewDisplayMode.All7Days"/></p>
        /// </remarks>
        public SchedulerWeekViewDisplayMode? WeekViewDisplayMode
        {
            get { return GetStringEnum<SchedulerWeekViewDisplayMode>("weekViewDisplayMode"); }
            set { SetCamelizedStringEnum<SchedulerWeekViewDisplayMode>("weekViewDisplayMode", value); }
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

        /// <summary>
        /// Gets and sets whether to show all 24 hours or just working ones.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is <see cref="SchedulerWorkingHoursDisplayMode.WorkingHoursAndNonWorkingHours"/></p>
        /// </remarks>
        public SchedulerWorkingHoursDisplayMode? WorkingHoursDisplayMode
        {
            get { return GetStringEnum<SchedulerWorkingHoursDisplayMode>("workingHoursDisplayMode"); }
            set { SetCamelizedStringEnum<SchedulerWorkingHoursDisplayMode>("workingHoursDisplayMode", value); }
        }
        #endregion
    }
}