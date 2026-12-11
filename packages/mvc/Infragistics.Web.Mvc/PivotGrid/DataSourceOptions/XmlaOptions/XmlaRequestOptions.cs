using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for XmlaDataSource's RequestOptions.
    /// </summary>
    public class XmlaRequestOptions : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public XmlaRequestOptions()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Gets or sets the value applied to XmlHttpRequest.withCredentials if supported by the user agent.
        /// Setting this property to true will allow IE8/IE9 to make authenticated cross-origin requests to tusted domains through XmlHttpRequest instead of XDomainRequest
        /// and will prompt the user for credentials.
        /// </summary>
        public bool? WithCredentials
        {
            get { return GetBool("withCredentials"); }
            set { SetBool("withCredentials", value); }
        }

        /// <summary>
        /// Gets or sets a callback to be invoked right before the request is send to the server.
        /// </summary>
        public string BeforeSend
        {
            get { return GetJSLiteral("beforeSend"); }
            set { SetJSLiteral("beforeSend", value); }
        }
        #endregion //Public Properties
    }
}