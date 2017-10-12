using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// 
    /// </summary>
    public enum BrushType
    {
        /// <summary>
        /// Linear gradient
        /// </summary>
        LinearGradient//,
        //RadialGradient
    }
}
