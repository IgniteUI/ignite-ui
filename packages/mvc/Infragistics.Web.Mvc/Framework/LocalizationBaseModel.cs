using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Framework
{
    /// <summary>
    /// A model used when setting locale, regional and language options
    /// </summary>
    public class LocalizationBaseModel : ModelWidgetBase
    {
        /// <summary>
        /// Gets/sets Language the control 
        /// </summary>
        public string Language {
            get { return GetString("language"); }
            set { SetString("language", value); }
        }
        /// <summary>
        /// Gets/sets the Regional of the control 
        /// </summary>
        public string Regional
        {
            get { return GetString("regional"); }
            set { SetString("regional", value); }
        }
        /// <summary>
        /// Gets/sets the Locale of the control 
        /// </summary>
        public string Locale
        {
            get
            {
                string str = this.GetJSLiteral("locale");
                if (str != null && str.Length > 1)
                    return str.Substring(1, str.Length - 2);
                return null;
            }
            set
            {
                if (value == null || value.Length < 4)
                    value = null;
                else
                {
                    if (value[value.Length - 1] == ',')
                        value = value.Substring(0, value.Length - 1);
                }
                this.SetJSLiteral("locale", value);
            }
        }
    }
}