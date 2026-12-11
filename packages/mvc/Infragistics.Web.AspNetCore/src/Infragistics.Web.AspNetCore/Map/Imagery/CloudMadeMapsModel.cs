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
    /// Model containing the options for the Cloud Made Maps background content.
    /// </summary>
    public class CloudMadeMapsModel : BackgroundContentModel
    {
        /// <summary>
        /// cloud made maps key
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
        /// cloud made maps paramer
        /// </summary>
        public double? Parameter
        {
            get
            {
                return GetDouble("parameter");
            }
            set
            {
                SetDouble("parameter", value);
            }
        }

    }
}

