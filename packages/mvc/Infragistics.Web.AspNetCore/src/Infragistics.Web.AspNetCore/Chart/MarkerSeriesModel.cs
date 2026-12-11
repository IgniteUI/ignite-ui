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
    ///<summary>
    ///class describing marker series object.
    ///</summary>
    public abstract partial class MarkerSeriesModel
        : SeriesModel
    {
        #region Public Properties
        ///<summary>
        ///Gets or sets the marker template for the current series object.
        ///</summary>
        public string MarkerTemplate
        {
            get
            {
                return GetJSLiteral("markerTemplate");
            }
            set
            {
                SetJSLiteral("markerTemplate", value);
            }
        }
        #endregion
    }
}
