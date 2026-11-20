using System;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using System.Diagnostics;
using System.IO;
using System.Threading.Tasks;
using System.Text;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.Primitives;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc.MiddleWare
#endif
{
    /// <summary>
    /// Module which process Http Request and manages files uploading
    /// </summary>
    public class UploadModuleMiddleware
    {
        RequestDelegate _next;
        #region Constants
        const string C_MARKER = "multipart/form-data; boundary=";
        const string B_MARKER = "boundary=";
        const string QUERY_STRING_GET_FILE_SIZE = "command=fileSize";
        private IOptions<UploadAppSettings> _appSettings;
        #endregion

        public UploadModuleMiddleware(RequestDelegate next, IOptions<UploadAppSettings> appSettings)
        {
            _next = next;
    
            _appSettings = appSettings;
        }

        #region Event Handlers
        /// <summary>
        /// Saving status for requests larger than maxAllowedContentLength(in web.config)
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        public async Task Invoke(HttpContext context)
        {          
            // Managed Pipeline Mode should be set to Integrated
            HttpRequest request = context.Request;
            HttpResponse responseObj = context.Response;
            string key = request.Query["key"];
            string cid = request.Query["cid"];
            if (request.Path.Value.Contains(UploadSettings.FILE_REQUEST_PATH))
            {
                if ((request.Method == "POST") &&
                    (responseObj.StatusCode == 404) && !string.IsNullOrEmpty(key))
                {
                    // save status for this request
                    this.SetFileSizeExceeded(key, -1, cid);
                }

                //HttpWorker worker = this.GetWorkerRequest(context);
                UploadSettings.AppSettings = _appSettings;
                // A relative upload folder is resolved against the application's content root.
                IHostEnvironment environment = context.RequestServices?.GetService(typeof(IHostEnvironment)) as IHostEnvironment;
                UploadSettings.ContentRootPath = environment?.ContentRootPath;
                int bufferSize = UploadSettings.GetBufferSize;
                string boundary;
                StringValues ct;
                string queryString, message = "";
                long length;
                byte[] data = null;
                bool isHtml5 = false;
                int read = 0;
                int bytesRead = 0;
                bool disconnected = false;             

                request.GetTypedHeaders().Headers.TryGetValue("Content-Type",out ct);
                //check if this is request for uploading file  
               // int compareResult = string.Compare(ct, 0, C_MARKER, 0, C_MARKER.Length);
                if (ct.ToString().Contains(C_MARKER))
                {
                    //length = long.Parse(worker.GetKnownRequestHeader(HttpWorkerRequest.HeaderContentLength));
                    length = Convert.ToInt64(request.ContentLength);
                    isHtml5 = !string.IsNullOrEmpty(request.Query["multiple"]);
                    //check request is only to get file size - if true than returns file size and end the response
                    //saves the length and returns file size when called from httphandler
                    queryString = request.QueryString.Value;
                    if (this.IsGetFileSize(queryString))
                    {
                        UploadProgressManager.Instance.AddFileSize(key, length);

                        // Asynchronously: Kestrel and IIS refuse synchronous I/O by default (AllowSynchronousIO).
                        await context.Response.Body.FlushAsync();
                        // application.Context.Response.Close();
                        // We should NOT use response.Flush or respone.End because it waits till the whole request is processed and then return response
                        return;
                    }

                    if (length > 0)
                    {
                        if (length > UploadSettings.GetMaxFileSizeLimit)
                        {
                            this.SetFileSizeExceeded(key, length, cid);
                            if (isHtml5)
                            {
                                context.Response.StatusCode = 404;
                                await context.Response.Body.FlushAsync();
                            }
                            return;
                        }
                        boundary = "--" + ct.ToString().Substring(ct.ToString().IndexOf(B_MARKER) + B_MARKER.Length);
                        //string sMIMEType = ct.Substring(ct.IndexOf("Content-Type:"));                    
                        #region Using RequestProcessor
                        using (RequestProcessor rp = new RequestProcessor(Encoding.UTF8, boundary, length, key, cid))
                        {
                            if (request.ContentLength > 0)
                            {
                                // set identifier of the file
                                // set unique controlid

                                //if (worker.GetPreloadedEntityBodyLength() > 0)
                                //{
                                // Read the first portion of data from the client
                                data = await ReadFullyAsync(request.Body);

                                rp.ProcessData(data, data.Length); //(data, 0, data.Length);
                                bytesRead = data.Length;
                                //}

                                // Read data    
                                while (bytesRead < length && !disconnected && !rp.IsCancelUpload && !rp.IsError && !rp.IsFinished)
                                {
                                    if (bytesRead + bufferSize > length)
                                    {
                                        bufferSize = (int)length - bytesRead;
                                    }
                                    data = new byte[bufferSize];
                                    read = 0;
                                    try
                                    {
                                        read = Convert.ToInt32(request.Body.Length);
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
                                    }
                                    else
                                    {
                                        // enters when user closes the browser while uploading
                                        disconnected = true;
                                    }
                                }

                                // M.H. 11 May 2011 - fix bug 74298:
                                //it should be removed temporary uploaded file
                                // M.H. 12 May 2011 - Fix bug 74298 - when file is over fileRequestsLimit - 2GB(in IIS6-7)
                                // Request is sned with different size in different browsers and request is finished but file is with status started, because the request is not correct!
                                // M.H. 30 May 2014 Fix for bug #172467: Wrong server error is thrown when there is no valid upload path under IE 8/9 - if there is error it should NOT be removed immediately fileInfo
                                rp.RemoveFile((disconnected), (!disconnected && rp.FileUploadStatus == UploadStatus.Started && !rp.IsError));
								// it should return xml because IE
								// M.H. 2 June 2014 Fix for bug #164477: igUpload.onError callback is not fired when UploadStarting handler is canceled
								if (rp.IsError)
								{
									message += string.Format("<error>{0}</error>", ((int)rp.Error));
								}
								if (!string.IsNullOrEmpty(rp.ServerMessage))
								{
									message += string.Format("<serverMessage>{0}</serverMessage>", rp.ServerMessage);
								}
								// UTF-8, as the MVC 5 module wrote it (Response.Write): igUpload reads the answer as UTF-8 text.
								byte[] byteData = Encoding.UTF8.GetBytes(String.Format("<root>{0}</root>", message));
                                context.Response.StatusCode = 200;
                                context.Response.ContentType = "text/xml; charset=utf-8";
                                await context.Response.Body.WriteAsync(byteData, 0, byteData.Length);                              
                                return;
                            }
                        }
                        #endregion
                    }
                }

            }
            else {
                await _next(context);
                return;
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
            // M.H. 11 May 2011 - fix bug 74298 - remove information 
            UploadProgressManager.Instance.SetFileSizeExceeded(key, string.Empty, fileSize, controlId);

            UploadProgressManager.Instance.RemoveUploadInfo(key, false, false);
        }

        /// <summary>
        /// Check if the request is for getting file size
        /// </summary>
        /// <param name="qs"></param>
        /// <returns></returns>
        private bool IsGetFileSize(string qs)
        {
            return (qs.Contains(UploadModuleMiddleware.QUERY_STRING_GET_FILE_SIZE)) ? true : false;
        }

        #endregion

        #region Dispose implementation
        /// <summary>
        /// Dispose Resources by file upload module
        /// </summary>
        public void Dispose()
        {
        }

        /// <summary>
        /// Reads a stream to its end. It blocks until the stream is read; the middleware itself reads the request
        /// asynchronously.
        /// </summary>
        /// <param name="input">The stream.</param>
        /// <returns>The bytes read.</returns>
        public static byte[] ReadFully(Stream input)
        {
            return ReadFullyAsync(input).GetAwaiter().GetResult();
        }

        private static async Task<byte[]> ReadFullyAsync(Stream input)
        {
            using (MemoryStream ms = new MemoryStream())
            {
                await input.CopyToAsync(ms);
                return ms.ToArray();
            }
        }
        #endregion
    }
}