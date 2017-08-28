using System;
using System.Collections.Generic;
using System.Linq;

namespace Infragistics.Web.Mvc.Framework
{
    public class LocalizationBaseModel : ModelWidgetBase
    {
       
        public string Language {
            get { return GetString("language"); }
            set { SetString("language", value); }
        }
        public string Regional
        {
            get { return GetString("regional"); }
            set { SetString("regional", value); }
        }
    }
}