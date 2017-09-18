using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// SchedulerAgendaViewSettings model
    /// </summary>
    public class SchedulerAgendaViewSettings : ModelBase
    {
        #region Constructors
        /// <summary>
        /// Default constructir
        /// </summary>
        public SchedulerAgendaViewSettings() { }

        /// <summary>
        /// SchedulerAgendaViewSettings constructor.
        /// </summary>
        /// <param name="dateRangeInterval">Number of days shown in AgendaView mode.</param>
        public SchedulerAgendaViewSettings(int dateRangeInterval)
        {
            this.DateRangeInterval = dateRangeInterval;
        }
        #endregion

        #region Properties
        /// <summary>
        /// Gets and sets the number of days shown in AgendaView mode.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 7</p>
        /// </remarks>
        public int? DateRangeInterval
        {
            get { return GetInt("dateRangeInterval"); }
            set { SetInt("dateRangeInterval", value); }
        }
        #endregion
    }
}