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
        private SchedulerWeekViewSettings settings = new SchedulerWeekViewSettings();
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
        /// Reference for the model of the wrapper.
        /// </summary>
        public SchedulerWeekViewSettings Model { get; set; }
        #endregion

        #region Settings
        /// <summary>
        /// Getter for the SchedulerWeekViewSettings model.
        /// </summary>
        public SchedulerWeekViewSettings Settings
        {
            get { return settings; }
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
        /// <param name="weekView">><see cref="SchedulerWeekViewDisplayMode"/></param>
        /// <returns></returns>
        public SchedulerWeekViewSettingsWrapper WeekViewDisplayModel(SchedulerWeekViewDisplayMode? weekView)
        {
            this.Model.WeekViewDisplayMode = weekView;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerWeekViewSettings.WorkingHoursDisplayMode"/>
        /// </summary>
        /// <param name="workingHours">><see cref="SchedulerWorkingHoursDisplayMode"/></param>
        /// <returns></returns>
        public SchedulerWeekViewSettingsWrapper TimeSlotInterval(SchedulerWorkingHoursDisplayMode? workingHours)
        {
            this.Model.WorkingHoursDisplayMode = workingHours;
            return this;
        }
        #endregion
    }
}