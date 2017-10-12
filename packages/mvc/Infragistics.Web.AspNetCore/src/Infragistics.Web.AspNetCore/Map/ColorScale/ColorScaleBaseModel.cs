using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the ColorScale property
    /// </summary>
#if DNX4
    [Serializable]
#endif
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

        private string GetBgTypeString(string TypeName)
        {
            return Camelize(TypeName).Replace("Model", "");
        }

        /// <summary>
        /// Gets or sets the scale Type.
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
