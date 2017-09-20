namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Helper class to allow usage of lambda expressions to build the SchedulerAgendaViewSettings in the MVC View.
    /// </summary>
    public class SchedulerAgendaViewSettingsBuilder : SchedulerAgendaViewSettings
    {
        #region Memebers
        private SchedulerAgendaViewSettings settings = new SchedulerAgendaViewSettings();
        #endregion

        #region Settings
        /// <summary>
        /// Scheduler AgendaView settings
        /// </summary>
        public SchedulerAgendaViewSettings Settings
        {
            get { return this.settings; }
        }
        #endregion

        #region Chained Methods
        /// <summary>
        /// Scheduler AgendaView settings method
        /// </summary>
        /// <returns></returns>
        public SchedulerAgendaViewSettingsWrapper GetSchedulerAgendaViewSettings()
        {
            var schedulerAgendaViewSettingsWrapper = new SchedulerAgendaViewSettingsWrapper();
            settings = schedulerAgendaViewSettingsWrapper.Settings;
            return schedulerAgendaViewSettingsWrapper;
        }
        #endregion
    }
}