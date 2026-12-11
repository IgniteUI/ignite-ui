using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Runtime.Serialization;
using System.Web.Mvc;
using System.Web.Script.Serialization;
using Newtonsoft.Json;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// implementation of a custom extension of JsonResult to handle the issues with large JSON results
    /// </summary>
    public class LargeJsonResult : JsonResult
    {
        /// <summary>
        /// Constructor initializing the maximum length 
        /// </summary>
        public LargeJsonResult()
        {
            MaxJsonLength = Int32.MaxValue;
            RecursionLimit = 100;
        }

        /// <summary>
        /// maximum json length (bytes)
        /// </summary>
        public new int MaxJsonLength { get; set; }

        /// <summary>
        /// recursion limit (stack size)
        /// </summary>
        public new int RecursionLimit { get; set; }

        /// <summary>
        /// override set response types and the instantiation of the JavaScriptSerializer
        /// </summary>
        /// <param name="context"></param>
        public override void ExecuteResult(ControllerContext context)
        {
            if (context == null)
            {
                throw new ArgumentNullException("context");
            }

            if (JsonRequestBehavior == JsonRequestBehavior.DenyGet && String.Equals(context.HttpContext.Request.HttpMethod, "GET", StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidOperationException(SR.GetString("Common_JsonRequestGetNotAllowed"));
            }

            HttpResponseBase response = context.HttpContext.Response;

            if (!String.IsNullOrEmpty(ContentType))
            {
                response.ContentType = ContentType;
            }
            else
            {
                response.ContentType = "application/json";
            }

            if (ContentEncoding != null)
            {
                response.ContentEncoding = ContentEncoding;
            }

            if (Data != null)
            {
				JsonSerializerSettings settings = new JsonSerializerSettings() { DateTimeZoneHandling = DateTimeZoneHandling.Utc };
				response.Write(JsonConvert.SerializeObject(Data, settings));
            }
        }

    }

}
