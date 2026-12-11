#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the ComboMultiSelectionSettings in the MVC View
    /// </summary>
    public class ComboMultiSelectionSettingsBuilder : ComboMultiSelectionSettings
    {
        #region Members
        private ComboMultiSelectionSettings settings = new ComboMultiSelectionSettings();
        #endregion

        #region Settings

        /// <summary>
        /// combo multi selection settings
        /// </summary>
        public ComboMultiSelectionSettings Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion

        #region Chained Methods
        /// <summary>
        /// combo multi selection method
        /// </summary>
        /// <returns></returns>
        public ComboMultiSelectionSettingsWrapper ComboMultiSelectionSettings()
        {
            var comboMultiSelectionSettingsWrapper = new ComboMultiSelectionSettingsWrapper();
            settings = comboMultiSelectionSettingsWrapper.Setting;
            return comboMultiSelectionSettingsWrapper;
        }
        #endregion
    }
}