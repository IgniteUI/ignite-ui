using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Scheduler
{
    /// <summary>
    /// Wrapper for <see cref="SchedulerViewModeSettings"/> model.
    /// </summary>
    public class SchedulerViewModeSettingsWrapper
    {
        #region Members
        private SchedulerViewModeSettings model;
        #endregion

        #region Constructor
        /// <summary>
        /// Default constructor
        /// </summary>
        public SchedulerViewModeSettingsWrapper() { }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public SchedulerViewModeSettingsWrapper(List<SchedulerViewMode> model)
        {
            this.Model.Views = model;
        }
        #endregion

        #region Properties
        /// <summary>
        /// Reference for the model of settings
        /// </summary>
        public SchedulerViewModeSettings Model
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

        /// <summary>
        /// <see cref="SchedulerViewModeSettings.Views"/>
        /// </summary>
        /// <param name="viewMode"><see cref="SchedulerViewMode"/></param>
        /// <returns></returns
        public SchedulerViewModeSettingsWrapper View(SchedulerViewMode viewMode)
        {
            this.Model.Views.Add(viewMode);
            return this;
        }
    }
}