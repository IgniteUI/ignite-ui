using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Stores configuration information for a map BackgroundContent.
    /// </summary>
#if MOBILE
    public abstract class BackgroundContentModel : MobileModelBase
#else
    public abstract class BackgroundContentModel : ModelBase
#endif
    {
        /// <summary>
        /// 
        /// </summary>
        public BackgroundContentModel()
        {
            this.Type = GetBgTypeString(this.GetType().Name);
        }

        private string GetBgTypeString(string TypeName)
        {
            return Camelize(TypeName).Replace("MapsModel", "");
        }
        /// <summary>
        /// Gets or sets the background Type.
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

    }
}

