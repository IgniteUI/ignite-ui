using System;
using System.Collections.Generic;
using System.Text;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    interface IRecordCountProvider
    {
        int? TotalRecordsCount { get; set; }
    }
}
