using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Scheduler
{
    /// <summary>
    /// Wrapper for <see cref="SchedulerWeekViewSettings"/> model.
    /// </summary>
    public class SchedulerWeekViewSettingsWrapper
    {
        #region Members
        private SchedulerWeekViewSettings model;
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public SchedulerWeekViewSettingsWrapper() { }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public SchedulerWeekViewSettingsWrapper(SchedulerWeekViewSettings model)
        {
            this.Model = model;
        }
        #endregion

        #region Propertis
        /// <summary>
        /// Reference for the model of settings.
        /// </summary>
        public SchedulerWeekViewSettings Model
        {
            get
            {
                return this.model;
            }
            set
            {
                this.model = value;
            }
        }
        #endregion

        #region Setters
        /// <summary>
        /// <see cref="SchedulerWeekViewSettings.TimeSlotInterval"/>
        /// </summary>
        /// <param name="timeslot">><see cref="SchedulerTimeSlotInterval"/></param>
        /// <returns></returns>
        public SchedulerWeekViewSettingsWrapper TimeSlotInterval(SchedulerTimeSlotInterval? timeslot)
        {
            this.Model.TimeSlotInterval = timeslot;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerWeekViewSettings.WeekViewDisplayMode"/>
        /// </summary>
        /// <param name="weekViewDisplayMode">><see cref="SchedulerWeekViewDisplayMode"/></param>
        /// <returns></returns>
        public SchedulerWeekViewSettingsWrapper WeekViewDisplayModel(SchedulerWeekViewDisplayMode? weekViewDisplayMode)
        {
            this.Model.WeekViewDisplayMode = weekViewDisplayMode;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerWeekViewSettings.WorkingHoursDisplayMode"/>
        /// </summary>
        /// <param name="workingHoursDisplayMode">><see cref="SchedulerWorkingHoursDisplayMode"/></param>
        /// <returns></returns>
        public SchedulerWeekViewSettingsWrapper WorkingHoursDisplayMode(SchedulerWorkingHoursDisplayMode? workingHoursDisplayMode)
        {
            this.Model.WorkingHoursDisplayMode = workingHoursDisplayMode;
            return this;
        }
        #endregion
    }
}