#region usings
using System;
using System.Collections.Generic;

using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc;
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
#if DNX4
    [Serializable]
#endif
    public class OpenStreetMaps
        : BackgroundContent<OpenStreetMapsModel>
    {

    }
}