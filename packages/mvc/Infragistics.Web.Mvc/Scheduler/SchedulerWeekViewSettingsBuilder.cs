using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Scheduler
{
    /// <summary>
    /// Helper class to allow usage of lambda expressions to build the SchedulerWeekViewSettings in the MVC View.
    /// </summary>
    public class SchedulerWeekViewSettingsBuilder : SchedulerWeekViewSettings
    {
        #region Members
        private SchedulerWeekViewSettings settings = new SchedulerWeekViewSettings();
        #endregion

        #region Settings
        /// <summary>
        /// Scheduler WeekView settings
        /// </summary>
        public SchedulerWeekViewSettings Settings
        {
            get { return this.settings; }
        }
        #endregion

        #region Chained Methods
        /// <summary>
        /// Scheduler WeekView settings method
        /// </summary>
        /// <returns></returns>
        public SchedulerWeekViewSettingsWrapper GetSchedulerWeekViewSettings()
        {
            var schedulerWeekViewSettingsWrapper = new SchedulerWeekViewSettingsWrapper();
            settings = schedulerWeekViewSettingsWrapper.Settings;
            return schedulerWeekViewSettingsWrapper;
        }
        #endregion
    }
}