using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using System.Web.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the ColorScale property
    /// </summary>
    [Serializable]
#if MOBILE
    public class ColorScaleBaseModel : MobileModelBase
#else
    public class ColorScaleBaseModel : ModelBase
#endif
    {
        #region Public Properties

        /// <summary>
        /// 
        /// </summary>
        public ColorScaleBaseModel()
        {
            this.Type = GetBgTypeString(this.GetType().Name);
        }

        private string GetBgTypeString(string typeName)
        {
            return Camelize(typeName).Replace("Model", "");
        }

        /// <summary>
        /// Gets or sets the scale type.
        /// </summary>
        protected string Type
        {
            get
            {
                return GetString("type");
            }
            set
            {
                SetString("type", value);
            }
        }

        #endregion
    }
}
