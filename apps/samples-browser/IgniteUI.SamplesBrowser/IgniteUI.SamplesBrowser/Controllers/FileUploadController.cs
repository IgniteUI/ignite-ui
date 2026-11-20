using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Mvc;
using Infragistics.Web.Mvc;
using IgniteUI.SamplesBrowser.Application;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class FileUploadController : Controller
    {
        private static readonly object UploadedFilesLock = new object();

        // The files this visitor uploaded (their information, not the files), kept like the rest of a visitor's sample
        // data. One list for the whole site would show a visitor the names of other visitors' files and never shrink.
        private static Dictionary<String, Dictionary<string, string>> UploadedFiles
        {
            get
            {
                lock (UploadedFilesLock)
                {
                    var uploadedFiles = SamplesBrowserContext.GetSessionObject("UploadedFiles") as Dictionary<String, Dictionary<string, string>>;
                    if (uploadedFiles == null)
                    {
                        uploadedFiles = new Dictionary<String, Dictionary<string, string>>();
                        SamplesBrowserContext.SetSessionObject("UploadedFiles", uploadedFiles);
                    }
                    return uploadedFiles;
                }
            }
        }

        [ActionName("aspnet-mvc-helper")]
        public ActionResult AspNetMvcHelper()
        {
            return View("aspnet-mvc-helper");
        }

        [ActionName("upload-progress-manager")]
        public ActionResult UploadProgrManager()
        {
            /* Code for registering the UploadProgressManager event handlers at startup (Program.cs)
               NOTE: igUpload event handlers should be registered only once
                UploadProgressManager.Instance.AddFinishingUploadEventHandler("serverID3", FileUploadController.HandlerUploadFinishing);
                UploadProgressManager.Instance.AddStartingUploadEventHandler("serverID3", FileUploadController.HandlerUploadStarting);
               and the igUpload middleware in the request pipeline:
                app.UseUploadModuleMiddleware();
                app.UseUploadHandlerMiddleware();
            */
            return View("upload-progress-manager");
        }

        // NOTE: igUpload handlers are registered at startup (Program.cs, App_Start/UploadConfig.cs)
        internal static void HandlerUploadStarting(object sender, UploadStartingEventArgs args)
        {
            Dictionary<String, Dictionary<string, string>> uploadedFiles = FileUploadController.UploadedFiles;
            string fileName = args.FileName;

            lock (uploadedFiles)
            if (uploadedFiles.ContainsKey(fileName))
            {
                Dictionary<string, string> fileInfo = null;
                uploadedFiles.TryGetValue(fileName, out fileInfo);
                args.ServerMessage = String.Format("$$(file_exists) {0}, {1}, {2}", fileInfo["fileName"], fileInfo["fileSize"], fileInfo["mimeType"]);
                args.Cancel = true;
            }
        }

        // NOTE: igUpload handlers are registered at startup (Program.cs, App_Start/UploadConfig.cs)
        internal static void HandlerUploadFinishing(object sender, UploadFinishingEventArgs args)
        {
            string filePath = String.Format("{0}{1}", args.FolderPath, args.TemporaryFileName);
            // The sample keeps the file's information, not the file. (The MVC 5 version deleted the file before this
            // check, so it never recorded anything and a second upload of the same file was never refused.)
            bool uploaded = System.IO.File.Exists(filePath);
			UploadConfig.DeleteFile(sender, args);
            if (uploaded)
            {
                try
                {
                    string folderPath = args.FolderPath;
                    string fileName = args.FileName;
                    string mimeType = args.MimeType;
                    long fileSize = args.FileSize;

                    Dictionary<string, string> fileInfo = new Dictionary<string, string>();
                    fileInfo.Add("fileName", fileName);
                    fileInfo.Add("folderPath", folderPath);
                    fileInfo.Add("mimeType", mimeType);
                    fileInfo.Add("fileSize", fileSize.ToString());

                    Dictionary<String, Dictionary<string, string>> uploadedFiles = FileUploadController.UploadedFiles;
                    lock (uploadedFiles)
                        uploadedFiles[args.FileName] = fileInfo;
                }
                catch (Exception ex)
                {
                    args.ServerMessage = ex.Message;
                }

                args.Cancel = false;
            }
        }
    }
}
