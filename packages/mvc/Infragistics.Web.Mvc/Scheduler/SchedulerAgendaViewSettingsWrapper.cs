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
        private SchedulerAgendaViewSettings model;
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
        /// Reference for the model of settings.
        /// </summary>
        public SchedulerAgendaViewSettings Model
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
        /// <see cref="SchedulerAgendaViewSettings.DateRangeInterval"/>
        /// </summary>
        /// <param name="dateRangeInterval">The date range interval.</param>
        /// <returns></returns>
        public SchedulerAgendaViewSettingsWrapper DateRangeInterval(int? dateRangeInterval)
        {
            this.Model.DateRangeInterval = dateRangeInterval;
            return this;
        }
        #endregion
    }
}