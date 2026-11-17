using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="DataSelectorPanelSettings"/> model.
    /// </summary>
    public class DataSelectorPanelSettingsWrapper : PivotPanelSettingsBaseWrapper<DataSelectorPanelSettings>
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public DataSelectorPanelSettingsWrapper(DataSelectorPanelSettings model)
            : base(model)
        {
        }
        #endregion //Constructor

        #region Setters (Chaining)

        /// <summary>
        /// Sets the pivot data selector panel settings model <see cref="DataSelectorPanelSettings.Location"/>
        /// </summary>
        /// <param name="location"></param>
        /// <returns>self</returns>
        public DataSelectorPanelSettingsWrapper Location(PivotPanelLocation location)
        {
            this.Model.Location = location;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}