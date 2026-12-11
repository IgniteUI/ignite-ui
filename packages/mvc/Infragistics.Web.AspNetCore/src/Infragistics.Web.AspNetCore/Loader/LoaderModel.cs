#region using
using System;
using Microsoft.AspNetCore.Mvc;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Class describing options available for the Loader.
    /// </summary>
    public class LoaderModel : ModelBase
    {
        #region Constructor
        /// <summary>
        /// Create LoaderModel
        /// </summary>
        public LoaderModel()
        {
        }

        protected LoaderModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }
        #endregion // Constructor

        #region Public Properties
        /// <summary>
        /// Sets the ID of the loader.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets the script path for the Java Script resources.
        /// </summary>
        /// <remarks>
        /// <p class="body">If it is not set then default value is used - "js".</p>
        /// </remarks>
        public string ScriptPath
        {
            get
            {
                string res = GetString("scriptPath");
                if (res == null)
                    res = "js";
                return res;
            }
            set { SetString("scriptPath", value); }
        }

        /// <summary>
        /// Sets the script path for the CSS resources.
        /// </summary>
        /// <remarks>
        /// <p class="body">If it is not set then default value is used - "css".</p>
        /// </remarks>
        public string CssPath
        {
            get
            {
                string res = GetString("cssPath");
                if (res == null)
                    res = "css";
                return res;
            }
            set { SetString("cssPath", value); }
        }

        /// <summary>
        /// Sets comma separated resources to load first. Can be either Infragistics module, or any .js or .css files in the same location as specified by <see cref="ScriptPath"/>.
        /// </summary>
        public string Resources
        {
            get { return GetString("resources"); }
            set { SetString("resources", value); }
        }

        /// <summary>
        /// Sets the theme name for the widgets on the page.
        /// </summary>
        public string Theme
        {
            get { return GetString("theme"); }
            set { SetString("theme", value); }
        }

        /// <summary>
        /// Sets the locale for the widgets on the page: "ja", "ru" etc.
        /// Not needed when English locale is used.
        /// </summary>
        public string Locale
        {
            get { return GetString("locale"); }
            set { SetString("locale", value); }
        }

        /// <summary>
        /// Sets the locale path for the location of localization js files.
        /// If omitted defaults to "modules/i18n" off the <see cref="ScriptPath"/>.
        /// </summary>
        public string LocalePath
        {
            get { return GetString("locale"); }
            set { SetString("locale", value); }
        }

        /// <summary>
        /// Indicates whether the loader should automatically detect browser's locale.
        /// Default value is false.
        /// </summary>
        public bool AutoDetectLocale
        {
            get { return GetBool("autoDetectLocale") == true; }
            set { SetBool("autoDetectLocale", value); }
        }

        /// <summary>
        /// Sets regional settings for the widgets on the page: "ja", "en-GB" etc.
        /// If ommitted, the settings are inferred from <see cref="Locale"/>.
        /// </summary>
        public string Regional
        {
            get { return GetString("regional"); }
            set { SetString("regional", value); }
        }

        #endregion // Public Properties

    }
}