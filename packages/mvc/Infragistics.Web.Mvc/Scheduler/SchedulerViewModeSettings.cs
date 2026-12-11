using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;


namespace Infragistics.Web.Mvc.Scheduler
{
    /// <summary>
    /// SchedulerViewModeSettings model
    /// </summary>
    public class SchedulerViewModeSettings : ModelBase
    {
        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public SchedulerViewModeSettings() { }
        #endregion

        #region Properties
        /// <summary>
        /// Gets and sets view mode of scheduler which represents calendar information in different ways.
        /// </summary>
        /// <remarks>
        /// <p class="body">All views are listed by default</p>
        /// </remarks>
        public List<SchedulerViewMode> Views
        {
            get { return GetIEnumerable<List<SchedulerViewMode>>("views"); }
            set { SetIEnumerable("views", value); }
        }
        #endregion
    }
}