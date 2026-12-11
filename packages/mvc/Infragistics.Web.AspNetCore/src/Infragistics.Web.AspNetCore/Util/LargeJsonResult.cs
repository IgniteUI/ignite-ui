using System;
using System.Collections.Generic;
using System.Linq;

using System.Runtime.Serialization;

using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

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
        /// Initializes a new instance of the <see cref="LargeJsonResult"/> class with the value to serialize
        /// (<see cref="JsonResult.Value"/>).
        /// </summary>
        /// <param name="value">The value to serialize.</param>
        public LargeJsonResult(object value) : base(value)
        {
        }

        /// <summary>
        /// override set response Types and the instantiation of the JavaScriptSerializer
        /// </summary>
        /// <param name="context"></param>
        public override async Task ExecuteResultAsync(ActionContext context)
        {
            if (context == null)
            {
                throw new System.ArgumentNullException("context");
            }


            Microsoft.AspNetCore.Http.HttpResponse response = context.HttpContext.Response;
          
            if (ContentType == null )
            {
                response.ContentType = "application/json";
            }


            if (Value != null)
            {
				JsonSerializerSettings settings = new JsonSerializerSettings() { DateTimeZoneHandling = DateTimeZoneHandling.Utc };
				string data = JsonConvert.SerializeObject(Value, settings);

				var bytes = System.Text.Encoding.UTF8.GetBytes(data);
                await response.Body.WriteAsync(bytes,0, bytes.Length);
                //(serializer.Serialize(Value));
            }
        }

    }

}
