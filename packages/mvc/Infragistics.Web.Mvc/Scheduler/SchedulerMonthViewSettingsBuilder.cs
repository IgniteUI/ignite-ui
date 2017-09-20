namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Helper class to allow usage of lambda expressions to build the SchedulerMonthViewSettings in the MVC View.
    /// </summary>
    public class SchedulerMonthViewSettingsBuilder : SchedulerMonthViewSettings
    {
        #region Members
        private SchedulerMonthViewSettings settings = new SchedulerMonthViewSettings();
        #endregion

        #region Settings
        /// <summary>
        /// Scheduler MonthView settings
        /// </summary>
        public SchedulerMonthViewSettings Settings
        {
            get { return this.settings; }
        }
        #endregion

        #region Chained Methods
        /// <summary>
        /// Scheduler MonthView settings method
        /// </summary>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper GetSchedulerMonthViewSettings()
        {
            var schedulerMonthViewSettingsWrapper = new SchedulerMonthViewSettingsWrapper();
            settings = schedulerMonthViewSettingsWrapper.Settings;
            return schedulerMonthViewSettingsWrapper;
        }
        #endregion
    }
}