#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region RestVerbSettingWrapper
    /// <summary>
    /// class used to wrap the RestVerbSetting, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class RestVerbSettingWrapper
    {
        #region Members
        private RestVerbSetting s = new RestVerbSetting();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped RestVerbSetting object
        /// </summary>
        public RestVerbSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        /// <summary>
        /// <see cref="RestVerbSetting.Url"/>
        /// </summary>
        /// <param name="url"></param>
        /// <returns></returns>
        public RestVerbSettingWrapper Url(string url)
        {
            this.s.Url = url;
            return this;
        }
        /// <summary>
        /// <see cref="RestVerbSetting.Template"/>
        /// </summary>
        /// <param name="tmpl"></param>
        /// <returns></returns>
        public RestVerbSettingWrapper Template(string tmpl)
        {
            this.s.Template = tmpl;
            return this;
        }
        /// <summary>
        /// <see cref="RestVerbSetting.Batch"/>
        /// </summary>
        /// <param name="batch"></param>
        /// <returns></returns>
        public RestVerbSettingWrapper Batch(bool batch)
        {
            this.s.Batch = batch;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //RestVerbSettingWrapper
}