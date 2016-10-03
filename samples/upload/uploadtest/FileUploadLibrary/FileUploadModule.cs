using System;
using System.Web;
using System.Globalization;
using System.IO;
using System.Text;
using System.Diagnostics;

namespace igFileUploader_prototype
{
    /// <summary>
    /// Module which process Http Request and manages files uploading
    /// </summary>
    public class FileUploadModule : IHttpModule
    {
        #region Constants
        const string C_MARKER = "multipart/form-data; boundary=";
        const string B_MARKER = "boundary=";
        const string QUERY_STRING_GET_FILE_SIZE = "command=fileSize";
        #endregion

        #region Methods
        /// <summary>
        /// Initialize File Upload Module attach to Begin Request, EndRequest event
        /// </summary>
        /// <param name="context"></param>
        public void Init(HttpApplication context)
        {
            context.BeginRequest += new EventHandler(this.OnBeginRequest);
            context.EndRequest += new EventHandler(this.OnEndRequest);
        }

        #endregion

        #region Event Handlers
        /// <summary>
        /// Saving status for requests larger than maxAllowedContentLength(in web.config)
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void OnEndRequest(Object sender, EventArgs e)
        {
            // Managed Pipeline Mode should be set to Integrated
            HttpRequest request = HttpContext.Current.Request;
            HttpResponse response = HttpContext.Current.Response;
            string key = request.QueryString["key"];
            string controlId = request.QueryString["cid"];

            if ((request.HttpMethod == "POST") &&
                (response.StatusCode == 404 && response.SubStatusCode == 13) && !string.IsNullOrEmpty(key))
            {
                // save status for this request
                this.SetFileSizeExceeded(key, -1, controlId);
            }

        }

        /// <summary>
        /// Event handler for begin request - processing request and make it in chunks according to size of the requests
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void OnBeginRequest(Object sender, EventArgs e)
        {
            // Create HttpApplication and HttpContext objects to access
            // request and response properties.
            HttpApplication application = sender as HttpApplication;
            HttpContext context = application.Context;
            HttpRequest request = context.Request;
            HttpWorkerRequest worker = this.GetWorkerRequest(application.Context);
            int bufferSize = Settings.GetBufferSize;
            string boundary, key, cid;
            string ct, queryString;
            long length;
            byte[] data = null;
            int read = 0;
            int bytesRead = 0;
            bool disconnected = false;

            ct = worker.GetKnownRequestHeader(HttpWorkerRequest.HeaderContentType);
            //check if this is request for uploading file            
            if (ct != null && string.Compare(ct, 0, C_MARKER, 0, C_MARKER.Length, true, CultureInfo.InvariantCulture) == 0 && request.FilePath.Contains(Settings.FILE_REQUEST_PATH))
            {
                length = long.Parse(worker.GetKnownRequestHeader(HttpWorkerRequest.HeaderContentLength));

                key = request.QueryString["key"];
                cid = request.QueryString["cid"];
                //check request is only to get file size - if true than returns file size and end the response
                //saves the length and returns file size when called from httphandler
                queryString = worker.GetQueryString();
                if (this.IsGetFileSize(queryString))
                {
                    UploadProgressManager.Instance.AddFileSize(key, length);
                    application.Context.Response.Close();
                    // We should NOT use response.Flush or respone.End because it waits till the whole request is processed and then return response
                    return;
                }

                if (length > 0)
                {
                    if (length > Settings.GetMaxFileSizeLimit)
                    {
                        this.SetFileSizeExceeded(key, length, cid);
                        return;
                    }
                    boundary = "--" + ct.Substring(ct.IndexOf(B_MARKER) + B_MARKER.Length);
                    //string sMIMEType = ct.Substring(ct.IndexOf("Content-Type:"));                    
                    #region Using RequestProcessor
                    using (RequestProcessor rp = new RequestProcessor(Encoding.UTF8, boundary, length, key, cid))
                    {
                        if (worker.HasEntityBody())
                        {
                            // set identifier of the file                            
                            // set unique controlid                            

                            if (worker.GetPreloadedEntityBodyLength() > 0)
                            {
                                // Read the first portion of data from the client
                                data = worker.GetPreloadedEntityBody();

                                rp.ProcessData(data, data.Length); //(data, 0, data.Length);
                                bytesRead = data.Length;
                            }

                            // Read data    
                            while (bytesRead < length && worker.IsClientConnected() && !disconnected && !rp.IsCancelUpload && !rp.IsError)
                            {
                                if (bytesRead + bufferSize > length)
                                {
                                    bufferSize = (int)length - bytesRead;
                                }
                                data = new byte[bufferSize];
                                read = 0;
                                try
                                {
                                    read = worker.ReadEntityBody(data, bufferSize);
                                }
                                catch (Exception ex)
                                {
                                    Trace.TraceError("Could not process request. Thrown exception: {0}", ex.Message);
                                    rp.CancelUpload();
                                    break;
                                }

                                if (read > 0)
                                {
                                    bytesRead += read;
                                    rp.ProcessData(data, read);
                                    //set status
                                }
                                else
                                {
                                    // enters when user closes the browser while uploading
                                    disconnected = true;
                                }
                            }

                            if (!worker.IsClientConnected() || disconnected || rp.IsCancelUpload || rp.IsError)
                            {
                                //it should be removed temporary uploaded file
                                rp.RemoveFile((!worker.IsClientConnected() || disconnected));
                            }

                            application.Context.Response.Close();
                            return;
                        }
                    }
                    #endregion
                }
            }
        }
        #endregion

        #region Helper Methods
        /// <summary>
        /// Set status of the file to FileSizeExceeded
        /// </summary>
        /// <param name="key"></param>
        /// <param name="fileSize"></param>
        /// <param name="controlId"></param>
        public void SetFileSizeExceeded(string key, long fileSize, string controlId)
        {            
            UploadProgressManager.Instance.SetFileSizeExceeded(key, "", fileSize, controlId);
        }

        /// <summary>
        /// Check if the request is for getting file size
        /// </summary>
        /// <param name="qs"></param>
        /// <returns></returns>
        private bool IsGetFileSize(string qs)
        {
            return (qs.Contains(FileUploadModule.QUERY_STRING_GET_FILE_SIZE)) ? true : false;            
        }

        /// <summary>
        /// Gets the Http worker request
        /// </summary>
        /// <param name="context">http context.</param>
        /// <returns>Worker request</returns>
        HttpWorkerRequest GetWorkerRequest(HttpContext context)
        {
            IServiceProvider provider = (IServiceProvider)HttpContext.Current;

            return (HttpWorkerRequest)provider.GetService(typeof(HttpWorkerRequest));
        }
        #endregion

        #region Dispose implementation
        /// <summary>
        /// Dispose Resources by file upload module
        /// </summary>
        public void Dispose()
        {
        }
        #endregion
    }
}