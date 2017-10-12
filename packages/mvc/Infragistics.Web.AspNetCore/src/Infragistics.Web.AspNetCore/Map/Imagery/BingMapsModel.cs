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
    /// Model containing the options for the Bing Maps background content.
    /// </summary>
    public class BingMapsModel : BackgroundContentModel
    {
        /// <summary>
        /// bing maps key
        /// </summary>
        public string Key
        {
            get
            {
                return GetString("key");
            }
            set
            {
                this.SetString("key", value);
            }
        }

        /// <summary>
        /// ImagerySet of the bing maps
        /// </summary>
        public ImagerySet? ImagerySet
        {
            get
            {
                return GetStringEnum<ImagerySet>("imagerySet");
            }
            set
            {
                SetCamelizedStringEnum("imagerySet", value);
            }
        }

    }
}

