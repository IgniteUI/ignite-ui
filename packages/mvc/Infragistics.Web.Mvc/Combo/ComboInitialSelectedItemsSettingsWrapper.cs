#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion 

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// class used to wrap the InitialSelectedItemsSettings, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igCombo via Lambda expressions in the View
    /// </summary>
    public class ComboInitialSelectedItemsSettingsWrapper<T> where T : class
    {
        #region Members
        private ComboInitialSelectedItemsSettings settings = new ComboInitialSelectedItemsSettings();
        #endregion

        #region Settings
        /// <summary>
        /// returns the wrapped ComboInitialSelectedItemsSettings object
        /// </summary>
        public ComboInitialSelectedItemsSettings Settings
        {
            get
            {
                return settings;
            }
        }
        #endregion

        #region Chainedmethods
        /// <summary>
        /// see ComboInitialSelectedItemsSettings.Index
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ComboInitialSelectedItemsSettingsWrapper<T> Index(int index)
        {
            this.settings.Index = index;
            return this;
        }

        /// <summary>
        /// see ComboInitialSelectedItemsSettings.Value
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public ComboInitialSelectedItemsSettingsWrapper<T> Value(string value)
        {
            this.settings.Value = value;
            return this;
        }
        #endregion
    }
}