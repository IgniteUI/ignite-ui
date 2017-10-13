using System;


#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    internal class BrushJsonModel : JsonModel
    {
        public BrushJsonModel(string json)
            : base(json)
        {

        }
    }
}