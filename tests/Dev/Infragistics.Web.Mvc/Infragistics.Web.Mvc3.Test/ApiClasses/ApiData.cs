using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    public class ApiData
    {
        public Dictionary<string, Widget> Widgets { get; set; }
        public Dictionary<string, Class> Classes { get; set; }
    }
}