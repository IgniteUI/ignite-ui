namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="SchedulerMonthViewSettings"/> model.
    /// </summary>
    public class SchedulerMonthViewSettingsWrapper
    {
        #region Members
        private SchedulerMonthViewSettings settings = new SchedulerMonthViewSettings();
        #endregion

        #region Constructor
        /// <summary>
        /// Default constructor
        /// </summary>
        public SchedulerMonthViewSettingsWrapper() { }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public SchedulerMonthViewSettingsWrapper(SchedulerMonthViewSettings model)
        {
            this.Model = model;
        }
        #endregion

        #region Properties
        /// <summary>
        /// Reference for the model of the wrapper.
        /// </summary>
        public SchedulerMonthViewSettings Model { get; set; }
        #endregion

        #region Settings
        /// <summary>
        /// Getter for the SchedulerMonthViewSettings model.
        /// </summary>
        public SchedulerMonthViewSettings Settings
        {
            get { return settings; }
        }
        #endregion

        #region Setters
        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.AgendaVisibilityType"/>
        /// </summary>
        /// <param name="type"><see cref="SchedulerAgendaVisibilityType"/></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper AgendaVisibilityType(SchedulerAgendaVisibilityType? type)
        {
            this.Model.AgendaVisibilityType = type;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.AppointmentMode"/>
        /// </summary>
        /// <param name="mode"><see cref="SchedulerAppointmentMode"/></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper AppointmentMode(SchedulerAppointmentMode? mode)
        {
            this.Model.AppointmentMode = mode;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.ViewSplitOrientation"/>
        /// </summary>
        /// <param name="orientation"><see cref="SchedulerViewSplitOrientation"/></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper ViewSplitOrientation(SchedulerViewSplitOrientation orientation)
        {
            this.Model.ViewSplitOrientation = orientation;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.AgendaVisible"/>
        /// </summary>
        /// <param name="visible"></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper AgendaVisible(bool? visible)
        {
            this.Model.AgendaVisible = visible;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.HorizontalSeparatorVisible"/>
        /// </summary>
        /// <param name="visible"></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper HorizontalSeparatorVisible(bool? visible)
        {
            this.Model.HorizontalSeparatorVisible = visible;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.NextMonthShown"/>
        /// </summary>
        /// <param name="shown"></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper NexMonthShown(bool? shown)
        {
            this.Model.NextMonthShown = shown;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.PreviousMonthShown"/>
        /// </summary>
        /// <param name="shown"></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper PreviousMonthShown(bool? shown)
        {
            this.Model.PreviousMonthShown = shown;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.VerticalSeparatorVisible"/>
        /// </summary>
        /// <param name="visible"></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper VerticalSeparatorVisible(bool? visible)
        {
            this.Model.VerticalSeparatorVisible = visible;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.WeekdayVisible"/>
        /// </summary>
        /// <param name="visible"></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper WeekdayVisible(bool? visible)
        {
            this.Model.WeekdayVisible = visible;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerMonthViewSettings.WeekNumberVisible"/>
        /// </summary>
        /// <param name="visible"></param>
        /// <returns></returns>
        public SchedulerMonthViewSettingsWrapper WeekNumberVisible(bool? visible)
        {
            this.Model.WeekNumberVisible = visible;
            return this;
        }
        #endregion
    }
}