using System;
using System.Collections.Generic;
using System.Linq;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    ///<summary>
    ///class describing legend base object.
    ///</summary>
    public abstract partial class LegendBaseModel : ModelWidgetBase
    {
    }
}