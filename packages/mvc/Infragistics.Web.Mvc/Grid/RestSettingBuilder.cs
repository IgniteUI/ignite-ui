#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region RestSettingBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the RestSetting collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class RestSettingBuilder<T> : RestSetting where T : class
    {
        #region Members
        private RestSetting settings = new RestSetting();
        #endregion

        #region Settings
        /// <summary>
        /// rest settings
        /// </summary>
        public RestSetting Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion // Settings

        #region  Chained Methods
        /// <summary>
        /// returns an object of RestSettingWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public RestSettingWrapper RestSetting()
        {
            var restSettingWrapper = new RestSettingWrapper();
            settings = restSettingWrapper.Setting;
            return restSettingWrapper;
        }
        #endregion
    }
    #endregion //RestSettingBuilder
}