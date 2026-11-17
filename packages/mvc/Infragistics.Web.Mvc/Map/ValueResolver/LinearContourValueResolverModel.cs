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
    /// Model containing the options for the ValueResolver property
    /// </summary>
    public partial class LinearContourValueResolverModel : ContourValueResolverModel
    {
        #region Public Properties
        ///<summary>
        ///Gets or sets the ValueCount property.
        ///</summary>
        public Double ValueCount
        {
            get
            {
                return GetDouble("valueCount").Value;
            }
            set
            {
                SetDouble("valueCount", value);
            }
        }
        #endregion
    }
}
