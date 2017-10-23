using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Scheduler
{
    /// <summary>
    /// Wrapper for <see cref="SchedulerDayViewSettings"/> model.
    /// </summary>
    public class SchedulerDayViewSettingsWrapper
    {
        #region  Members
        private SchedulerDayViewSettings model;
        #endregion

        #region Constructor        
        /// <summary>
        /// Default constructor
        /// </summary>
        public SchedulerDayViewSettingsWrapper() { }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="settings">The settings.</param>
        public SchedulerDayViewSettingsWrapper(SchedulerDayViewSettings settings)
        {
            this.Model = settings;
        }
        #endregion

        #region Properties        
        /// <summary>
        /// Reference for the model of settings.
        /// </summary>
        public SchedulerDayViewSettings Model {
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

        /// <summary>
        /// <see cref="SchedulerDayViewSettings.DayViewNumberOfDays"/>.
        /// </summary>
        /// <param name="numberOfDays"></param>
        /// <returns></returns>
        public SchedulerDayViewSettingsWrapper DayViewDisplayMode(int numberOfDays)
        {
            this.Model.DayViewNumberOfDays = numberOfDays;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerDayViewSettings.TimeSlotInterval"/>
        /// </summary>
        /// <param name="timeSlotInterval"></param>
        /// <returns></returns>
        public SchedulerDayViewSettingsWrapper TimeSlotInterval(SchedulerTimeSlotInterval timeSlotInterval)
        {
            this.Model.TimeSlotInterval = timeSlotInterval;
            return this;
        }
    }
}