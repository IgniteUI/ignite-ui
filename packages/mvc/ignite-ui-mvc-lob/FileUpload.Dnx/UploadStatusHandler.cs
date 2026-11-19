using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;


#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Handler which process the client commands for file upload
    /// </summary>
    public class UploadStatusHandler 
    {
        private RequestDelegate _next;

        public UploadStatusHandler(RequestDelegate next)
        {
            _next = next;
        }
        #region Constants

        #endregion

        #region Public Properties
        /// <summary>
        /// Another request can not use the IHttpHandler instance.
        /// </summary>
        public bool IsReusable
        {
            get { return false; }
        }
        #endregion

        #region Public Methods
        /// <summary>
        /// Get from request command and file key and calls uploadprogressmanager according to command
        /// </summary>
        /// <param name="context"></param>
        public async Task Invoke(HttpContext context)
        {        
            string key = context.Request.Query["key"];
            string command = context.Request.Query["command"];
            string response = string.Empty;
            UploadProgressManager upm = UploadProgressManager.Instance;
            
            if(key !=null && command != null)
            {
                //check which command is selected
                switch (command)
                {
                    case UploadSettings.Commands.Status:
                        response = upm.CommandGetStatus(key);
                        break;
                    case UploadSettings.Commands.Cancel:
                        upm.CancelUpload(key);
                        break;
                    case UploadSettings.Commands.FileSize:
                        response = upm.CommandGetFileSize(key);
                        break;
                    default:
                        break;
                }

                try
                {
                    context.Response.ContentType = UploadSettings.RESPONSE_CONTENT_TYPE;
                    await context.Response.WriteAsync(response);
                }
                catch (Exception ex)
                {
                    System.Diagnostics.Trace.TraceError("Exception thrown in Process Request: ", ex.Message);
                }
                // Answered: the rest of the pipeline would run on a response that has already started.
                return;
            }
            await _next(context);
        }
        #endregion
    }
}

