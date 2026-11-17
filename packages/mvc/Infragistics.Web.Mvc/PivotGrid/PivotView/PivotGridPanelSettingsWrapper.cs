using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="PivotGridPanelSettings"/> model.
    /// </summary>
    public class PivotGridPanelSettingsWrapper : PivotPanelSettingsBaseWrapper<PivotGridPanelSettings>
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public PivotGridPanelSettingsWrapper(PivotGridPanelSettings model)
            : base(model)
        {
        }
        #endregion //Constructor
    }
}