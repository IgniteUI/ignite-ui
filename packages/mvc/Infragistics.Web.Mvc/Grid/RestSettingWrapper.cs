#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region RestSettingWrapper
    /// <summary>
    /// class used to wrap the RestSetting, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class RestSettingWrapper
    {
        #region Members
        private RestSetting s = new RestSetting();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped RestSetting object
        /// </summary>
        public RestSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        /// <summary>
        /// <see cref="RestSetting.Create"/>
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public RestSettingWrapper Create(Action<RestVerbSettingBuilder<RestVerbSetting>> builder)
        {
            var b = new RestVerbSettingBuilder<RestVerbSetting>();
            builder(b);
            this.s.Create = b.Setting;
            return this;
        }
        /// <summary>
        /// <see cref="RestSetting.Update"/>
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public RestSettingWrapper Update(Action<RestVerbSettingBuilder<RestVerbSetting>> builder)
        {
            var b = new RestVerbSettingBuilder<RestVerbSetting>();
            builder(b);
            this.s.Update = b.Setting;
            return this;
        }
        /// <summary>
        /// <see cref="RestSetting.Remove"/>
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public RestSettingWrapper Remove(Action<RestVerbSettingBuilder<RestVerbSetting>> builder)
        {
            var b = new RestVerbSettingBuilder<RestVerbSetting>();
            builder(b);
            this.s.Remove = b.Setting;
            return this;
        }
        /// <summary>
        /// <see cref="RestSetting.EncodeRemoveInRequestUri"/>
        /// </summary>
		/// <param name="encodeRemoveInRequestUri"></param>
        /// <returns></returns>
        public RestSettingWrapper EncodeRemoveInRequestUri(bool encodeRemoveInRequestUri)
        {
			this.s.EncodeRemoveInRequestUri = encodeRemoveInRequestUri;
            return this;
        }
        /// <summary>
        /// <see cref="RestSetting.ContentSerializer"/>
        /// </summary>
        /// <param name="contentSerializer"></param>
        /// <returns></returns>
        public RestSettingWrapper ContentSerializer(string contentSerializer)
        {
            this.s.ContentSerializer = contentSerializer;
            return this;
        }
        /// <summary>
        /// <see cref="RestSetting.ContentType"/>
        /// </summary>
        /// <param name="contentType"></param>
        /// <returns></returns>
        public RestSettingWrapper ContentType(string contentType)
        {
            this.s.ContentType = contentType;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //RestSettingWrapper
}