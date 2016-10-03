using System;
using System.Collections.Generic;
using System.Text;
using System.Web.Script.Serialization;
using System.Collections;

namespace igFileUploader_prototype
{   
    /// <summary>
    /// Singleton class
    /// Proxy class which is used as instance in HTTPModule and HttpHandler - get commands from httphandler and send it to module
    /// Get information for each of the file from HTTPModule and send it to httphandler
    /// </summary>
    public class UploadProgressManager
    {

        #region Constants
        const int PENDING_FILESIZE_CHECKERS_LIMIT = 1;
        const int TIMER_DELAY_REMOVING_FILESIZE = 25000;// in milliseconds
        const int TIMER_DELAY_REMOVING_FILEINFO = 25000; // in milliseconds
        #endregion

        #region Private Member Variables
        Dictionary<string, FileUploadInfo> _dictFiles = new Dictionary<string, FileUploadInfo>();
        Dictionary<string, long> _dictFileSizes = new Dictionary<string, long>();

        // dictionaries that hold each 
        Dictionary<string, EventHandler<FileUploadStartingEventArgs>> _dictEventHandlersStartingUpload = new Dictionary<string, EventHandler<FileUploadStartingEventArgs>>();
        Dictionary<string, EventHandler<FileUploadFinishingEventArgs>> _dictEventHandlersFinishingUpload = new Dictionary<string, EventHandler<FileUploadFinishingEventArgs>>();
        Dictionary<string, EventHandler<FileUploadCancelledEventArgs>> _dictEventHandlersCancelledUpload = new Dictionary<string, EventHandler<FileUploadCancelledEventArgs>>();
        Dictionary<string, EventHandler<FileUploadFinishedEventArgs>> _dictEventHandlersFinishedUpload = new Dictionary<string, EventHandler<FileUploadFinishedEventArgs>>();
        Dictionary<string, EventHandler<FileUploadOverwritingEventArgs>> _dictEventHandlersFileUploadOverwriting = new Dictionary<string, EventHandler<FileUploadOverwritingEventArgs>>();

        private static volatile UploadProgressManager instance;
        private static object syncRoot = new Object();

        // private static object syncRoot = new Object();
        #endregion

        #region Constructors
        private UploadProgressManager() { }
        #endregion

        #region Public static property implementing singleton pattern
        /// <summary>
        /// Property which gets the instance of the singleton class
        /// </summary>
        public static UploadProgressManager Instance
        {
            get
            {
                if (instance == null)
                {
                    lock (syncRoot)
                    {
                        if (instance == null)
                            instance = new UploadProgressManager();
                    }
                }

                return instance;
            }
        }
        #endregion

        #region Methods setting internal information about file - set status, uloaded bytes, etc.
        /// <summary>
        /// Start uploading new file
        /// </summary>
        /// <param name="fileName"></param>
        /// <param name="tmpFileName"></param>
        /// <param name="folderPath"></param>
        /// <param name="fileSize"></param>
        /// <param name="currentlyUploadedBytes"></param>
        /// <param name="key"></param>
        /// <param name="controlId"></param>
        /// <param name="rp"></param>
        /// <returns></returns>
        internal bool UploadNewFile(string fileName, string tmpFileName, string folderPath, long fileSize, long currentlyUploadedBytes, string key, string controlId, RequestProcessor rp)
        {
            // check if there is file with the same key in the dictionary
            FileUploadInfo fileUploadInfo = this.GetUploadedFileByKey(key);
            if (fileUploadInfo != null)
                key = System.Guid.NewGuid().ToString();

            fileUploadInfo = new FileUploadInfo(fileName, fileSize, currentlyUploadedBytes, controlId);
            fileUploadInfo.FolderPath = folderPath;
            fileUploadInfo.FileStatus = FileUploadStatus.Started;
            fileUploadInfo.TemporaryFileName = tmpFileName;
            this.AddDictFiles(key, fileUploadInfo);
            // first it should be set request processor for the file
            fileUploadInfo.SetRequestProcessor(rp);

            this.OnFileUploadStarted(fileUploadInfo);
            return true;
        }

        /// <summary>
        /// Set information for uploaded bytes - get from request processor
        /// </summary>
        /// <param name="bytesUploaded"></param>
        /// <param name="key"></param>
        internal void SetUploadedBytes(int bytesUploaded, string key)
        {
            FileUploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf == null)
                return;
            upf.UploadedBytes += bytesUploaded;
        }

        internal void SetMIMEType(string MIMEType, string key)
        {
            FileUploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf == null)
                return;
            upf.MIMEType = MIMEType;
        }

        /// <summary>
        /// Set internal error - for instance could not write file or could not process request
        /// </summary>
        /// <param name="error"></param>
        /// <param name="key"></param>
        internal void SetError(FileError error, string key)
        {
            FileUploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf == null)
                return;

            upf.Error = error;
        }

        internal bool GetOverwritingFile(string key)
        {
            FileUploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf == null)
                return true;

            return OnFileUploadOverwriting(upf);
        }
        /// <summary>
        /// Called when file is finished as set file status to finished
        /// </summary>
        /// <param name="key"></param>
        public bool SetFinishingFile(string key)
        {
            bool isToDeleteFile = false;
            FileUploadInfo upf = this.GetUploadedFileByKey(key);

            if (upf == null)
                return true;

            // fire event FileUploadFinishing
            isToDeleteFile = this.OnFileUploadFinishing(upf);
            upf.FileStatus = FileUploadStatus.Finished;
            return isToDeleteFile;

        }

        /// <summary>
        /// Get file uploading info from dictionary
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public FileUploadInfo GetUploadedFileByKey(string key)
        {
            FileUploadInfo fileInfo = null;

            lock (this._dictFiles)
            {
                if (!string.IsNullOrEmpty(key) && this._dictFiles.ContainsKey(key))
                {
                    fileInfo = this._dictFiles[key];
                }
            }
            return fileInfo;
        }

        /// <summary>
        /// Remove file from dictionary
        /// Fire event for finishing file
        /// </summary>
        /// <param name="key"></param>
        /// <param name="isClientDisconnected"></param>
        public void RemoveFileInformation(string key, bool isClientDisconnected)
        {
            FileUploadInfo fileUploadInfo = this.GetUploadedFileByKey(key);

            if (fileUploadInfo != null)
            {                
                if (isClientDisconnected)
                {
                    fileUploadInfo.FileStatus = FileUploadStatus.CancelledByClientConnection;
                }
                this.OnFileUploadFinished(fileUploadInfo);
                
                // file should be removed with delay 
                // example: When client send cancel command then it should be delayed removing from dictionary so the client to check whether the file is cancelled indeed
                System.Timers.Timer t = new System.Timers.Timer(UploadProgressManager.TIMER_DELAY_REMOVING_FILEINFO);
                t.Elapsed += delegate { this.RemoveFileFromDictionaryWithDelay(t, key); };
                t.AutoReset = false;
                t.Start();
            }
        }

        private void RemoveFileFromDictionaryWithDelay(System.Timers.Timer timer, string key)
        {
            this.DeleteDictFile(key);
            timer.Dispose();
        }


        #endregion


        #region Methods which change _dictFiles
        private bool AddDictFiles(string fileKey, FileUploadInfo fileInfo)
        {
            bool isSuccessfullyAdded = false;

            lock (this._dictFiles)
            {
                if (!this._dictFiles.ContainsKey(fileKey))
                {
                    this._dictFiles.Add(fileKey, fileInfo);
                    isSuccessfullyAdded = true;
                }
            }

            return isSuccessfullyAdded;
        }

        private bool DeleteDictFile(string key)
        {
            bool isAdded = false;

            lock (this._dictFiles)
            {
                isAdded = this._dictFiles.Remove(key);
            }

            return isAdded;
        }

        private bool AddDictFileSizes(string fileKey, long fileSize)
        {
            bool isSuccessfullyAdded = false;

            lock (this._dictFileSizes)
            {
                if (!this._dictFileSizes.ContainsKey(fileKey))
                {
                    this._dictFileSizes.Add(fileKey, fileSize);
                    isSuccessfullyAdded = true;
                }
            }

            return isSuccessfullyAdded;
        }

        private bool DeleteDictFileSizes(string key)
        {
            bool isAdded = false;

            lock (this._dictFileSizes)
            {
                isAdded = this._dictFileSizes.Remove(key);
            }

            return isAdded;
        }
        #endregion

        #region Methods for processing Commands from HTTPHandler
        /// <summary>
        /// Get status for the file - filestatus, uploaded bytes - in json format
        /// </summary>
        /// <param name="key"></param>
        /// <returns>string in json format: status, bytesUploaded, total filesize, error</returns>
        public string CommandGetStatus(string key)
        {
            // called from httphandler
            int status = (int)FileUploadStatus.NotStarted;
            long bytesUploaded = 0;
            long fileSize = 0;
            JavaScriptSerializer jss = new JavaScriptSerializer();
            Hashtable hashTable = new Hashtable();
            FileError error;

            FileUploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf == null)
            {
                status = (Int32)FileUploadStatus.NoSuchFile;
                error = FileError.KeyFileNotFound;
            }
            else
            {
                fileSize = upf.FileSize;
                status = ((Int32)upf.FileStatus);
                bytesUploaded = upf.UploadedBytes;
                error = upf.Error;
                if (upf.FileStatus == FileUploadStatus.Finished || upf.FileStatus == FileUploadStatus.FileSizeExceeded)
                {
                    this.RemoveFileInformation(key, false);
                }
            }
            hashTable["status"] = status;
            hashTable["size"] = fileSize;
            hashTable["bytesUploaded"] = bytesUploaded;
            hashTable["error"] = error;
            return jss.Serialize(hashTable);
        }

        /// <summary>
        /// Get file size and deletes from filesize dictionary element with specific key
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public string CommandGetFileSize(string key)
        {
            long fileSize = 0;
            JavaScriptSerializer jss = new JavaScriptSerializer();
            Hashtable hashTable = new Hashtable();

            fileSize = this.GetFileSize(key);
            hashTable["fileSize"] = fileSize;
            return jss.Serialize(hashTable);
        }

        /// <summary>
        /// Cancel upload 
        /// </summary>
        /// <param name="key"></param>
        public void CancelUpload(string key)
        {
            FileUploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf == null)
                return;

            upf.FileStatus = FileUploadStatus.CancelledByClientCommand;

            // for the specified file call cancel from its request processor
            upf.CancelUpload();
            this.OnFileUploadCancelled(upf);
        }
        #endregion

        #region File Size Dictionary Functions
        /// <summary>
        /// 
        /// </summary>
        /// <param name="key"></param>
        /// <param name="fileSize"></param>
        internal void AddFileSize(string key, long fileSize)
        {            
            // check if exists file with such key     
            if (this._dictFileSizes.ContainsKey(key))
            {
                return;
            }
            this.AddDictFileSizes(key, fileSize);
            
            // it is started timer to remove file with delay
            System.Timers.Timer t = new System.Timers.Timer(UploadProgressManager.TIMER_DELAY_REMOVING_FILESIZE);
            t.Elapsed += delegate { this.RemoveUnusedFileSizeInstances(t, key); };
            t.AutoReset = false;
            t.Start();
            
        }

        /// <summary>
        /// Create fileinfo in collection and sets its status to filesize exceeded
        /// </summary>
        /// <param name="key"></param>
        /// <param name="fileName"></param>
        /// <param name="fileSize"></param>
        /// <param name="controlId"></param>
        internal void SetFileSizeExceeded(string key, string fileName, long fileSize, string controlId)
        {
            FileUploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf != null)
            {
                return;
            }

            FileUploadInfo fileInfo = new FileUploadInfo(fileName, fileSize, 0, controlId);
            fileInfo.FileStatus = FileUploadStatus.FileSizeExceeded;
            upf.Error = FileError.FileSizeExceeded;
            this.AddDictFiles(key, fileInfo);
        }

        /// <summary>
        /// Get file size instance with specified key and remove it from file size collection
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        private long GetFileSize(string key)
        {
            long fileSize = 0;
            lock (this._dictFileSizes)
            {
                if (!string.IsNullOrEmpty(key) && this._dictFileSizes.ContainsKey(key))
                {
                    fileSize = this._dictFileSizes[key];
                }
            }
            return fileSize;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="key"></param>
        private void RemoveUnusedFileSizeInstances(System.Timers.Timer timer, string key)
        {
            this.DeleteDictFileSizes(key);
            timer.Dispose();
        }
        #endregion

        #region Calling Event Hnadlers Methods
        private void OnFileUploadStarted(FileUploadInfo fileInfo)
        {
            EventHandler<FileUploadStartingEventArgs> handlerStartingUpload = this.GetStartingUploadEventHandler(fileInfo.ControlId);

            if (handlerStartingUpload != null)
            {
                FileUploadStartingEventArgs e = new FileUploadStartingEventArgs(fileInfo);
                try
                {
                    handlerStartingUpload(this, e);
                }
                catch (Exception ex)
                {
                    this.TrackError("Exception thrown in OnFileUploadStarted. ", ex);
                }
                if (e.Cancel)
                {
                    fileInfo.IsServerSideCancelled = true;
                    fileInfo.FileStatus = FileUploadStatus.CancelledByEvent;
                    fileInfo.CancelUpload();
                }
            }
        }

        private void OnFileUploadCancelled(FileUploadInfo fileInfo)
        {
            EventHandler<FileUploadCancelledEventArgs> handlerCancelUpload = this.GetCancelledUploadEventHandler(fileInfo.ControlId);

            if (handlerCancelUpload != null)
            {
                try
                {
                    handlerCancelUpload(this, new FileUploadCancelledEventArgs(fileInfo));
                }
                catch (Exception ex)
                {
                    this.TrackError("Exception thrown in OnFileUploadCancelled - calling event handler. ", ex);
                }
            }
        }

        private bool OnFileUploadFinishing(FileUploadInfo fileInfo)
        {
            bool isToDeleteFile = false;
            EventHandler<FileUploadFinishingEventArgs> handlerFinishingUpload = this.GetFinishingUploadEventHandler(fileInfo.ControlId);

            if (handlerFinishingUpload != null)
            {
                FileUploadFinishingEventArgs e = new FileUploadFinishingEventArgs(fileInfo);
                try
                {
                    handlerFinishingUpload(this, e);
                }
                catch (Exception ex)
                {
                    this.TrackError("Exception thrown in OnFileUploadFinishing - calling event handler. ", ex);
                }
                if (e.Cancel)
                {
                    isToDeleteFile = true;
                }
            }

            return isToDeleteFile;
        }

        private void OnFileUploadFinished(FileUploadInfo fileInfo)
        {
            EventHandler<FileUploadFinishedEventArgs> handlerFinishedUpload = this.GetFinishedUploadEventHandler(fileInfo.ControlId);

            if (handlerFinishedUpload != null)
            {
                try
                {
                    handlerFinishedUpload(this, new FileUploadFinishedEventArgs(fileInfo));
                }
                catch (Exception ex)
                {
                    this.TrackError("Exception thrown in OnFileUploadFinished - calling event handler. ", ex);
                }
            }
        }

        internal bool OnFileUploadOverwriting(FileUploadInfo fileInfo)
        {
            bool isToOverwriteFile = true;
            EventHandler<FileUploadOverwritingEventArgs> handlerFileUploadOverwriting = this.GetFileUploadOverwritingEventHandler(fileInfo.ControlId);

            if (handlerFileUploadOverwriting != null)
            {
                FileUploadOverwritingEventArgs e = new FileUploadOverwritingEventArgs(fileInfo);
                try
                {
                    handlerFileUploadOverwriting(this, e);
                }
                catch (Exception ex)
                {
                    this.TrackError("Exception thrown in OnFileUploadOverwriting - calling event handler. ", ex);
                }

                isToOverwriteFile = !e.Cancel;
            }
            return isToOverwriteFile;
        }
        #endregion

        #region Adding events to dictionary
        #region Starting Upload Add/Remove/Get Methods
        /// <summary>
        /// Add Starting Upload event handler in dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void AddStartingUploadEventHandler(string controlId, EventHandler<FileUploadStartingEventArgs> eventHandler)
        {
            if (!this._dictEventHandlersStartingUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersStartingUpload.Add(controlId, eventHandler);
            }
            else
            {
                this._dictEventHandlersStartingUpload[controlId] += eventHandler;
            }
        }

        /// <summary>
        /// Remove starting upload event handler from dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void RemoveStartingUploadEventHandler(string controlId, EventHandler<FileUploadStartingEventArgs> eventHandler)
        {
            if (this._dictEventHandlersStartingUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersStartingUpload[controlId] -= eventHandler;
            }
        }

        /// <summary>
        /// Get starting upload event handler by unique control identifier
        /// </summary>
        /// <param name="controlId"></param>
        /// <returns></returns>
        private EventHandler<FileUploadStartingEventArgs> GetStartingUploadEventHandler(string controlId)
        {
            if (this._dictEventHandlersStartingUpload.ContainsKey(controlId))
            {
                return this._dictEventHandlersStartingUpload[controlId];
            }

            return null;
        }
        #endregion

        #region Finishing Upload Add/Remove/Get Methods
        /// <summary>
        /// Add finishing upload event handler in dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void AddFinishingUploadEventHandler(string controlId, EventHandler<FileUploadFinishingEventArgs> eventHandler)
        {
            if (!this._dictEventHandlersFinishingUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersFinishingUpload.Add(controlId, eventHandler);
            }
            else
            {
                this._dictEventHandlersFinishingUpload[controlId] += eventHandler;
            }
        }

        /// <summary>
        /// Remove finishing upload event handler from dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void RemoveFinishingUploadEventHandler(string controlId, EventHandler<FileUploadFinishingEventArgs> eventHandler)
        {
            if (this._dictEventHandlersFinishingUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersFinishingUpload[controlId] -= eventHandler;
            }
        }

        /// <summary>
        /// Get finishing upload event handler by unique control identifier
        /// </summary>
        /// <param name="controlId"></param>
        /// <returns></returns>
        private EventHandler<FileUploadFinishingEventArgs> GetFinishingUploadEventHandler(string controlId)
        {
            if (this._dictEventHandlersFinishingUpload.ContainsKey(controlId))
            {
                return this._dictEventHandlersFinishingUpload[controlId];
            }

            return null;
        }
        #endregion

        #region Cancel Upload Add/Remove/Get Methods
        /// <summary>
        /// Add event handler for cancelled event handler in dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void AddCancelledUploadEventHandler(string controlId, EventHandler<FileUploadCancelledEventArgs> eventHandler)
        {
            if (!this._dictEventHandlersCancelledUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersCancelledUpload.Add(controlId, eventHandler);
            }
            else
            {
                this._dictEventHandlersCancelledUpload[controlId] += eventHandler;
            }
        }

        /// <summary>
        /// Remove from dictionary Cancelled Upload Event Handler
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void RemoveCancelledUploadEventHandler(string controlId, EventHandler<FileUploadCancelledEventArgs> eventHandler)
        {
            if (this._dictEventHandlersCancelledUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersCancelledUpload[controlId] -= eventHandler;
            }
        }

        /// <summary>
        /// Get cancelled file upload event handler by unique control identifier
        /// </summary>
        /// <param name="controlId"></param>
        /// <returns></returns>
        private EventHandler<FileUploadCancelledEventArgs> GetCancelledUploadEventHandler(string controlId)
        {
            if (this._dictEventHandlersCancelledUpload.ContainsKey(controlId))
            {
                return this._dictEventHandlersCancelledUpload[controlId];
            }

            return null;
        }
        #endregion

        #region Finished Upload Add/Remove/Get Methods
        /// <summary>
        /// Add finished upload event handler in dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void AddFinishedUploadEventHandler(string controlId, EventHandler<FileUploadFinishedEventArgs> eventHandler)
        {
            if (!this._dictEventHandlersFinishedUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersFinishedUpload.Add(controlId, eventHandler);
            }
            else
            {
                this._dictEventHandlersFinishedUpload[controlId] += eventHandler;
            }
        }

        /// <summary>
        /// Remove finished upload event handler from dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void RemoveFinishedUploadEventHandler(string controlId, EventHandler<FileUploadFinishedEventArgs> eventHandler)
        {
            if (this._dictEventHandlersFinishedUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersFinishedUpload[controlId] -= eventHandler;
            }
        }

        /// <summary>
        /// Get finished upload event handler from dictionary by unique control identifier
        /// </summary>
        /// <param name="controlId"></param>
        /// <returns></returns>
        private EventHandler<FileUploadFinishedEventArgs> GetFinishedUploadEventHandler(string controlId)
        {
            if (this._dictEventHandlersFinishedUpload.ContainsKey(controlId))
            {
                return this._dictEventHandlersFinishedUpload[controlId];
            }

            return null;
        }
        #endregion

        #region File Upload Overwriting Add/Remove/Get Methods
        /// <summary>
        /// Add in event handlers dictionary Event handler for event when file is overwriting
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void AddFileUploadOverwritingEventHandler(string controlId, EventHandler<FileUploadOverwritingEventArgs> eventHandler)
        {
            if (!this._dictEventHandlersFileUploadOverwriting.ContainsKey(controlId))
            {
                this._dictEventHandlersFileUploadOverwriting.Add(controlId, eventHandler);
            }
            else
            {
                this._dictEventHandlersFileUploadOverwriting[controlId] += eventHandler;
            }
        }

        /// <summary>
        /// Remove event handlers for file upload overwriting from dictionary 
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void RemoveFileUploadOverwritingEventHandler(string controlId, EventHandler<FileUploadOverwritingEventArgs> eventHandler)
        {
            if (this._dictEventHandlersFileUploadOverwriting.ContainsKey(controlId))
            {
                this._dictEventHandlersFileUploadOverwriting[controlId] -= eventHandler;
            }
        }

        /// <summary>
        /// Get event handler for upload overwriting by unique control id
        /// </summary>
        /// <param name="controlId"></param>
        /// <returns></returns>
        private EventHandler<FileUploadOverwritingEventArgs> GetFileUploadOverwritingEventHandler(string controlId)
        {
            if (this._dictEventHandlersFileUploadOverwriting.ContainsKey(controlId))
            {
                return this._dictEventHandlersFileUploadOverwriting[controlId];
            }

            return null;
        }
        #endregion        
        #endregion


        #region Tracking Error Methods
        /// <summary>
        /// Track error 
        /// </summary>
        /// <param name="error"></param>
        /// <param name="args"></param>
        private void TrackError(string error, params object[] args)
        {
            System.Diagnostics.Trace.TraceError(error, args);
        }

        /// <summary>
        /// Track Error from exception
        /// </summary>
        /// <param name="error"></param>
        /// <param name="ex"></param>
        private void TrackError(string error, Exception ex)
        {
            System.Diagnostics.Trace.TraceError(String.Format("{0}. Exception message: {1}. ", error, ex.Message));
        } 
        #endregion
    }    
}
