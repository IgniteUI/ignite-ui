using System;
using System.Collections.Generic;
using System.Web;

namespace igFileUploader_prototype
{
    /// <summary>
    /// Handler which process the client commands for file upload
    /// </summary>
    public class UploadStatusHandler : IHttpHandler
    {
        #region Constants
        const string RESPONSE_CONTENT_TYPE = "application/json";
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
                case Settings.Commands.Status:
                    response = upm.CommandGetStatus(key);
                    break;
                case Settings.Commands.Cancel:
                    upm.CancelUpload(key);
                    break;
                case Settings.Commands.FileSize:
                    response = upm.CommandGetFileSize(key);
                    //context.Response.Write("test");
                    break;
                default:
                    break;
            }
            
            context.Response.ContentType = UploadStatusHandler.RESPONSE_CONTENT_TYPE;
            context.Response.Write(response);
            context.Response.Flush();
        }
        #endregion
    }
}

