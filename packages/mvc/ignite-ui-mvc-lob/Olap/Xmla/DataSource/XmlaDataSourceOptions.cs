using System.Collections.Generic;
using Infragistics.Olap.Core;
using System.Net;
using System;

namespace Infragistics.Olap.Xmla
{    
    internal class XmlaDataSourceOptions : MdxDataSourceOptions
    {

        public string ServerUrl { get; set; }

        public RequestOptions RequestOptions { get; set; }

    }

//#if TINYCLR
//    [System.Runtime.CompilerServices.WidgetModule("OlapDataSource")]
//#endif
    internal class RequestOptions : NetworkCredential
    {
        public RequestOptions(string userName, string password)
            : this(userName, password, string.Empty)
        {
        }

        public RequestOptions(string userName, string password, string domain) :
            base(userName, password, domain)
        {
        }
    }
}
