using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="SchedulerAgendaViewSettings"/> model.
    /// </summary>
    public class SchedulerAgendaViewSettingsWrapper
    {
        #region Members
        private SchedulerAgendaViewSettings settings = new SchedulerAgendaViewSettings();
        #endregion

        #region Constructor
        /// <summary>
        /// Default constructor
        /// </summary>
        public SchedulerAgendaViewSettingsWrapper() { }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public SchedulerAgendaViewSettingsWrapper(SchedulerAgendaViewSettings model)
        {
            this.Model = model;
        }
        #endregion

        #region Properties
        /// <summary>
        /// Reference for the model of the wrapper.
        /// </summary>
        public SchedulerAgendaViewSettings Model { get; set; }
        #endregion

        #region Settings
        /// <summary>
        /// Getter for the SchedulerAgendaViewSettings model.
        /// </summary>
        public SchedulerAgendaViewSettings Settings
        {
            get { return settings; }
        }
        #endregion

        #region Setters
        public SchedulerAgendaViewSettingsWrapper DateRangeInterval(int? dateRangeInterval)
        {
            this.Model.DateRangeInterval = dateRangeInterval;
            return this;
        }
        #endregion
    }
}