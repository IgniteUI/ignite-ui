using System;
using System.Collections.Generic;
using System.Web;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Handler which process the client commands for file upload
    /// </summary>
    public class UploadStatusHandler : IHttpHandler
    {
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
        public void ProcessRequest(HttpContext context)
        {
            string key = context.Request["key"];
            string command = context.Request["command"];
            string response = string.Empty;
            UploadProgressManager upm = UploadProgressManager.Instance;
            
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
                context.Response.Write(response);
                if (context.Response.IsClientConnected)
                    context.Response.Flush();
            }
            catch (Exception ex)
            {
                System.Diagnostics.Trace.TraceError("Exception thrown in Process Request: ", ex.Message);
            }
        }
        #endregion
    }
}

