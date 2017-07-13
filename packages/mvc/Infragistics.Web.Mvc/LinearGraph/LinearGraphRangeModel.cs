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
#if MOBILE
    public partial class LinearGraphRangeModel : MobileModelBase
#else
    public partial class LinearGraphRangeModel : ModelBase
#endif
	{
	}
}
