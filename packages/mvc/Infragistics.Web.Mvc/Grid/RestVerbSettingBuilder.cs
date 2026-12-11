#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region RestVerbSettingBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the RestVerbSetting collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class RestVerbSettingBuilder<T> : RestVerbSetting where T : class
    {
        #region Members
        private RestVerbSetting setting = new RestVerbSetting();
        #endregion

        #region Settings
        /// <summary>
        /// list of rest verb settings
        /// </summary>
        public RestVerbSetting Setting
        {
            get
            {
                return this.setting;
            }
        }
        #endregion // Settings

        #region  Chained Methods
        /// <summary>
        /// returns an object of RestVerbSettingWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public RestVerbSettingWrapper RestVerbSetting()
        {
            var restVerbSettingWrapper = new RestVerbSettingWrapper();
            setting = restVerbSettingWrapper.Setting;
            return restVerbSettingWrapper;
        }
        #endregion
    }
    #endregion //RestVerbSettingBuilder
}