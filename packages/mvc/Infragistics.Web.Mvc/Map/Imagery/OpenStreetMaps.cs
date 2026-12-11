#region usings
using System;
using System.Collections.Generic;
using System.Web;
using System.Linq.Expressions;
using System.Web.Mvc;
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// A wrapper to configure a open street maps background content with a fluent interface.
    /// </summary>
    [Serializable]
    public class OpenStreetMaps
        : BackgroundContent<OpenStreetMapsModel>
    {

    }
}