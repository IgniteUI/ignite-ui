using System;
using System.Collections.Generic;
using System.Text;
using System.Web.Script.Serialization;
using System.Collections;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{   
    /// <summary>
    /// Singleton class
    /// Proxy class which is used as instance in HTTPModule and HttpHandler - get commands from httphandler and send it to module
    /// Get information for each of the file from HTTPModule and send it to httphandler
    /// </summary>
    [Serializable]
    public class UploadProgressManager
    {
        #region Constants
        const int PENDING_FILESIZE_CHECKERS_LIMIT = 1;
        const int TIMER_DELAY_REMOVING_FILESIZE = 25000;// in milliseconds
        const int TIMER_DELAY_REMOVING_UPLOADINFO = 25000; // in milliseconds
        #endregion

        #region Private Member Variables
        ISafeDictionary<string, UploadInfo> _dictFiles;
        ISafeDictionary<string, long> _dictFileSizes;
        
        // dictionaries that hold each 
        Dictionary<string, EventHandler<UploadStartingEventArgs>> _dictEventHandlersStartingUpload = new Dictionary<string, EventHandler<UploadStartingEventArgs>>();
        Dictionary<string, EventHandler<UploadFinishingEventArgs>> _dictEventHandlersFinishingUpload = new Dictionary<string, EventHandler<UploadFinishingEventArgs>>();
		Dictionary<string, EventHandler<FileUploadingEventArgs>> _dictEventHandlersFileUploading = new Dictionary<string, EventHandler<FileUploadingEventArgs>>();
        Dictionary<string, EventHandler<UploadFinishedEventArgs>> _dictEventHandlersFinishedUpload = new Dictionary<string, EventHandler<UploadFinishedEventArgs>>();

        internal bool _isCustomUpload = false;

        private static volatile UploadProgressManager instance;
        private static object syncRoot = new Object();

        // private static object syncRoot = new Object();
        #endregion

        #region Constructors
        private UploadProgressManager()
        {
            _dictFileSizes = new SafeDictionary<string, long>();

            Type t = null;
            string dictionaryProviderSetting;
            try
            {
                dictionaryProviderSetting = UploadSettings.CustomDictionaryProvider;
                if (!String.IsNullOrEmpty(dictionaryProviderSetting))
                {
                    
                    //type = dictionaryProviderSetting.Substring(0, dictionaryProviderSetting.IndexOf(','));
                    //assemblyName = dictionaryProviderSetting.Substring(dictionaryProviderSetting.IndexOf(',') + 1);
                    //assembly = System.Reflection.Assembly.LoadFile(assemblyName);
                    /*
                    ISafeDictionary<string, UploadInfo> _dictFiles = (ISafeDictionary<string, UploadInfo>)assembly.CreateInstance(type);
                    ISafeDictionary<string, UploadInfo> _dictFileSizes = (ISafeDictionary<string, UploadInfo>)assembly.CreateInstance(type);
                    */
                    //t = assembly.GetType(type);
                    t = System.Type.GetType(dictionaryProviderSetting);
                    if (t != null)
                    {
                        //Type[] typeArgs = { typeof(string), typeof(UploadInfo) };
                        //Type t2 = t.MakeGenericType(typeArgs);
                        _dictFiles = (ISafeDictionary<string, UploadInfo>)Activator.CreateInstance(t);

                        //Type[] typeArgs2 = { typeof(string), typeof(long) };
                        //t2 = t.MakeGenericType(typeArgs2);
                        //_dictFileSizes = (ISafeDictionary<string, long>)Activator.CreateInstance(t2);
                        _isCustomUpload = true;
                    }
                    
                }
            }
            catch (Exception)
            {
                t = null;
            }
            if (t == null)
            {
                _dictFiles = new SafeDictionary<string, UploadInfo>();
            }
        }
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
                    //lock (syncRoot)
                    //{
                    if (instance == null)
                    {
                        instance = new UploadProgressManager();
                    }
                    //}
                    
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
        /// <param name="mimeType"></param>
        /// <param name="rp"></param>
        /// <returns></returns>
        internal UploadInfo UploadNewFile(string fileName, string tmpFileName, string folderPath, long fileSize, long currentlyUploadedBytes, string key, string controlId, string mimeType, RequestProcessor rp)
        {
            // check if there is file with the same key in the dictionary
            UploadInfo uploadInfo = this.GetUploadedFileByKey(key);
            if (uploadInfo != null)
            {
                return null;
            }
            //    key = System.Guid.NewGuid().ToString();

            uploadInfo = new UploadInfo(fileName, fileSize, currentlyUploadedBytes, controlId);
			if (rp.AdditionalDataFields != null) 
			{
				uploadInfo.AdditionalDataFields = rp.AdditionalDataFields;
			}
            uploadInfo.FolderPath = folderPath;
            uploadInfo.FileStatus = UploadStatus.Started;
            uploadInfo.TemporaryFileName = tmpFileName;
            uploadInfo.MimeType = mimeType;
            this.AddDictFiles(key, uploadInfo);
            // first it should be set request processor for the file
            uploadInfo.SetRequestProcessor(rp);
            this.OnUploadStarted(uploadInfo);
            return uploadInfo;
        }
        /// <summary>
        /// Set internal error - for instance could not write file or could not process request
        /// </summary>
        /// <param name="error"></param>
        /// <param name="key"></param>
        internal void SetError(FileError error, string key)
        {
            UploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf == null)
                return;

            upf.Error = error;
        }

        
       /// <summary>
       /// Called when file is finished as set file status to finished
       /// </summary>
       /// <param name="upf"></param>
       /// <returns></returns>
        public bool SetFinishingFile(UploadInfo upf)
        {
            // fire event UploadFinishing
            bool isToDeleteFile = this.OnUploadFinishing(upf);
            return isToDeleteFile;
        }
        /// <summary>
        /// This function is called every time file chunk is saved(called only when FileSaveType is MemoryStream)
        /// </summary>
        /// <param name="upf"></param>
        /// <param name="chunk"></param>
        /// <param name="offset"></param>
        /// <param name="count"></param>
        /// <returns></returns>
		public bool FileUploading(UploadInfo upf, byte[] chunk, int offset, int count)
		{
			if (upf == null) { 
				return false;
			}

			byte[] arr = new byte[count];
			Buffer.BlockCopy(chunk, offset, arr, 0, count);
			return this.OnFileUploading(upf, arr);
		}

        /// <summary>
        /// Get file uploading info from dictionary
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public UploadInfo GetUploadedFileByKey(string key)
        {
            UploadInfo uploadInfo = null;

            //lock (this._dictFiles) {
            if (!string.IsNullOrEmpty(key) && this._dictFiles != null)
            {
                this._dictFiles.TryGetValue(key, out uploadInfo);
            }
            //}
            return uploadInfo;
        }

        internal void UpdateUploadInfo(string key, UploadInfo info)
        {
            //lock (this._dictFiles) {
            if (!string.IsNullOrEmpty(key))
            {
                if (this._dictFiles.ContainsKey(key))
                {
                    this._dictFiles[key] = info;
                }
            }
        }

        /// <summary>
        /// Remove file from dictionary
        /// Fire event for finishing file
        /// </summary>
        /// <param name="key"></param>
        /// <param name="IsCancelledByClient"></param>
        /// <param name="isToRemoveWithoutDelay"></param>
        public void RemoveUploadInfo(string key, bool IsCancelledByClient, bool isToRemoveWithoutDelay)
        {
            // M.H. 12 May 2011 - Fix bug 74298 - add attribute isToRemoveWithoutDelay
            UploadInfo UploadInfo = this.GetUploadedFileByKey(key);

            if (UploadInfo != null)
            {
                if (IsCancelledByClient)
                {
                    UploadInfo.FileStatus = UploadStatus.CancelledByClientConnection;
                }
                else if (isToRemoveWithoutDelay) 
                {
                    UploadInfo.FileStatus = UploadStatus.FileSizeExceeded;
                }                
                this.OnUploadFinished(UploadInfo);
                // file should be removed with delay 
                // example: When client send cancel command then it should be delayed removing from dictionary so the client to check whether the file is cancelled indeed
                if (isToRemoveWithoutDelay)
                {
                    this.DeleteDictFile(key);
                }
                else
                {
                    System.Timers.Timer t = new System.Timers.Timer(UploadProgressManager.TIMER_DELAY_REMOVING_UPLOADINFO);
                    t.Elapsed += delegate { this.RemoveFileFromDictionaryWithDelay(t, key); };
                    t.AutoReset = false;
                    t.Start();
                }
            }
        }
        #endregion


        #region Methods which change _dictFiles

        /// <summary>
        /// Remove upload info from dictionary with delay
        /// </summary>
        /// <param name="timer">delay timer which will be disposed after upload info is removed</param>
        /// <param name="key">key of the  upload info</param>
        private void RemoveFileFromDictionaryWithDelay(System.Timers.Timer timer, string key)
        {
            this.DeleteDictFile(key);
            timer.Dispose();
        }

        /// <summary>
        /// Add uploadInfo to dictionary 
        /// </summary>
        /// <param name="fileKey">key of the file</param>
        /// <param name="uploadInfo">upload information object</param>
        /// <returns></returns>
        private bool AddDictFiles(string fileKey, UploadInfo uploadInfo)
        {
            bool isSuccessfullyAdded = false;

            //lock (this._dictFiles){
                try
                {
                    isSuccessfullyAdded = this._dictFiles.CheckAndAdd(fileKey, uploadInfo);                    
                }
                catch (Exception ex)
                {
                    this.TrackError("Error thrown in AddDictFiles while trying to add file. ", ex);
                }
            //}
            return isSuccessfullyAdded;
        }

        /// <summary>
        /// Delete upload info from with dictionary with the specified key
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        private bool DeleteDictFile(string key)
        {
            bool isAdded = false;

            //lock (this._dictFiles) {
                isAdded = this._dictFiles.Remove(key);
            //}

            return isAdded;
        }

        /// <summary>
        /// Add to filesize dictionary size of the file with the specified key
        /// </summary>
        /// <param name="fileKey">key of the file</param>
        /// <param name="fileSize">size of the file</param>
        /// <returns></returns>
        private bool AddDictFileSizes(string fileKey, long fileSize)
        {
            bool isSuccessfullyAdded = false;

            //lock (this._dictFileSizes) {
                try
                {
                    isSuccessfullyAdded = this._dictFileSizes.CheckAndAdd(fileKey, fileSize);                        
                }
                catch (Exception ex)
                {
                    this.TrackError("Error thrown in AddDictFileSizes while trying to add file. ", ex);
                }
                    
                
            //}

            return isSuccessfullyAdded;
        }

        /// <summary>
        /// Delete from file size dictionary filesize of the file with the specified key
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        private bool DeleteDictFileSizes(string key)
        {
            bool isRemoved = false;

            //lock (this._dictFileSizes) {
                isRemoved = this._dictFileSizes.Remove(key);
            //}

            return isRemoved;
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
            int status = (int)UploadStatus.NotStarted;
            long bytesUploaded = 0;
            long fileSize = 0;
            JavaScriptSerializer jss = new JavaScriptSerializer();
            Hashtable hashTable = new Hashtable();
            FileError error;
            string serverMessage = string.Empty;

            UploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf == null)
            {
                status = (Int32)UploadStatus.NoSuchFile;
                error = FileError.KeyFileNotFound;
            }
            else
            {
                fileSize = upf.FileSize;
                status = ((Int32)upf.FileStatus);
                bytesUploaded = upf.UploadedBytes;
                error = upf.Error;
                serverMessage = upf.ServerMessage;
                // M.H. 11 May 2011 - fix bug 74298: remove file info is called in httpmodule                
            }

            hashTable["serverMessage"] = serverMessage;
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
            UploadInfo upf = this.GetUploadedFileByKey(key);
            if (upf == null)
                return;

            upf.FileStatus = UploadStatus.CancelledByClientCommand;

            // for the specified file call cancel from its request processor
            upf.CancelUpload();
        }
        #endregion

        #region File Size Dictionary Functions
        /// <summary>
        /// Add file size to the dectionary and after specified delay will remove it from the collection
        /// </summary>
        /// <param name="key">key of the file</param>
        /// <param name="fileSize">size of the file</param>
        internal void AddFileSize(string key, long fileSize)
        {            
            // check if exists file with such key     
            if (!this.AddDictFileSizes(key, fileSize))
                return;
            
            // it is started timer to remove file with delay
            System.Timers.Timer t = new System.Timers.Timer(UploadProgressManager.TIMER_DELAY_REMOVING_FILESIZE);
            t.Elapsed += delegate { this.RemoveUnusedFileSizeInstances(t, key); };
            t.AutoReset = false;
            t.Start();
        }

        /// <summary>
        /// Create upload info in collection and sets its status to filesize exceeded
        /// </summary>
        /// <param name="key"></param>
        /// <param name="fileName"></param>
        /// <param name="fileSize"></param>
        /// <param name="controlId"></param>
        internal void SetFileSizeExceeded(string key, string fileName, long fileSize, string controlId)
        {
            UploadInfo upf = this.GetUploadedFileByKey(key);
            // there should not exist file in the dictionary collection
            if (upf != null)
            {
                return;
            }

            UploadInfo uploadInfo = new UploadInfo(fileName, fileSize, 0, controlId);
            uploadInfo.FileStatus = UploadStatus.FileSizeExceeded;
            uploadInfo.Error = FileError.FileSizeExceeded;
            this.AddDictFiles(key, uploadInfo);
        }

        /// <summary>
        /// Get file size instance with specified key and remove it from file size collection
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        private long GetFileSize(string key)
        {
            long fileSize = 0;
            //lock (this._dictFileSizes) {
            
            if (!string.IsNullOrEmpty(key))
            {
                this._dictFileSizes.TryGetValue(key, out fileSize);
            }
            //}
            return fileSize;
        }

        /// <summary>
        /// Remove from file size dictionary file with specified key
        /// </summary>
        /// <param name="timer"></param>
        /// <param name="key"></param>
        private void RemoveUnusedFileSizeInstances(System.Timers.Timer timer, string key)
        {
            this.DeleteDictFileSizes(key);
            timer.Dispose();
        }
        #endregion

        #region Calling Event Hnadlers Methods
        private void OnUploadStarted(UploadInfo uploadInfo)
        {
            EventHandler<UploadStartingEventArgs> handlerStartingUpload = this.GetStartingUploadEventHandler(uploadInfo.ControlId);

            if (handlerStartingUpload != null)
            {
                UploadStartingEventArgs e = new UploadStartingEventArgs(uploadInfo);
                try
                {
                    handlerStartingUpload(this, e);
                }
                catch (Exception ex)
                {
                    this.TrackError("Exception thrown in OnUploadStarted. ", ex);
                }
				uploadInfo.ServerMessage = e.ServerMessage;
                if (e.Cancel)
                {
                    uploadInfo.Error = FileError.ServerSideCancel;
                    uploadInfo.IsServerSideCancelled = true;
                    uploadInfo.FileStatus = UploadStatus.CancelledByEvent;
                    uploadInfo.CancelUpload();
                }
            }
        }

        private bool OnUploadFinishing(UploadInfo uploadInfo)
        {
            bool isToDeleteFile = false;
            EventHandler<UploadFinishingEventArgs> handlerFinishingUpload = this.GetFinishingUploadEventHandler(uploadInfo.ControlId);

            if (handlerFinishingUpload != null)
            {
                UploadFinishingEventArgs e = new UploadFinishingEventArgs(uploadInfo);
                try
                {
                    handlerFinishingUpload(this, e);
                }
                catch (Exception ex)
                {
                    this.TrackError("Exception thrown in OnUploadFinishing - calling event handler. ", ex);
                }
				uploadInfo.ServerMessage = e.ServerMessage;
                if (e.Cancel)
                {
                    isToDeleteFile = true;
                    // M.H. 20 Mar 2013 Fix for bug #129460: UploadFinished event fires after canceling UploadFinishing
                    uploadInfo.Error = FileError.ServerSideCancel;
                    uploadInfo.IsServerSideCancelled = true;
                    uploadInfo.FileStatus = UploadStatus.CancelledByEvent;
                }
            }

            return isToDeleteFile;
        }
		private bool OnFileUploading(UploadInfo uploadInfo, byte[] chunk) 
		{
			bool isCancel = false;
			EventHandler<FileUploadingEventArgs> handlerFileUploading = this.GetFileUploadingEventHandler(uploadInfo.ControlId);

			if (handlerFileUploading != null)
			{
				FileUploadingEventArgs e = new FileUploadingEventArgs(uploadInfo, chunk);
				try
				{
					handlerFileUploading(this, e);
				}
				catch (Exception ex)
				{
					this.TrackError("Exception thrown in OnUploadFinishing - calling event handler. ", ex);
				}
				if (e.Cancel)
				{
					isCancel = true;
				}
			}

			return isCancel;
		}

        private void OnUploadFinished(UploadInfo uploadInfo)
        {
            EventHandler<UploadFinishedEventArgs> handlerFinishedUpload = this.GetFinishedUploadEventHandler(uploadInfo.ControlId);

            if (handlerFinishedUpload != null)
            {
				UploadFinishedEventArgs e = new UploadFinishedEventArgs(uploadInfo);
                try
                {
                    handlerFinishedUpload(this, e);
                }
                catch (Exception ex)
                {
                    this.TrackError("Exception thrown in OnUploadFinished - calling event handler. ", ex);
                }
				if (!string.IsNullOrEmpty(e.ServerMessage))
				{
					uploadInfo.ServerMessage = e.ServerMessage;
				}
            }
        }
        #endregion

        #region Adding events to dictionary
        #region Starting Upload Add/Remove/Get Methods
        /// <summary>
        /// Add Starting Upload event handler in dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void AddStartingUploadEventHandler(string controlId, EventHandler<UploadStartingEventArgs> eventHandler)
        {
			// M.H. 23 Jul 2014 Fix for bug #176113: Memory leaks on the server as page refreshes
            this.RemoveStartingUploadEventHandler(controlId, eventHandler);
			this._dictEventHandlersStartingUpload.Add(controlId, eventHandler);
        }

        /// <summary>
        /// Remove starting upload event handler from dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void RemoveStartingUploadEventHandler(string controlId, EventHandler<UploadStartingEventArgs> eventHandler)
        {
            if (this._dictEventHandlersStartingUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersStartingUpload[controlId] -= eventHandler;
				// M.H. 23 Jul 2014 Fix for bug #176113: Memory leaks on the server as page refreshes
				this._dictEventHandlersStartingUpload.Remove(controlId);
            }
        }

        /// <summary>
        /// Get starting upload event handler by unique control identifier
        /// </summary>
        /// <param name="controlId"></param>
        /// <returns></returns>
        private EventHandler<UploadStartingEventArgs> GetStartingUploadEventHandler(string controlId)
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
        public void AddFinishingUploadEventHandler(string controlId, EventHandler<UploadFinishingEventArgs> eventHandler)
        {
			// M.H. 23 Jul 2014 Fix for bug #176113: Memory leaks on the server as page refreshes
            this.RemoveFinishingUploadEventHandler(controlId, eventHandler);
            this._dictEventHandlersFinishingUpload.Add(controlId, eventHandler);
        }

        /// <summary>
        /// Remove finishing upload event handler from dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void RemoveFinishingUploadEventHandler(string controlId, EventHandler<UploadFinishingEventArgs> eventHandler)
        {
            if (this._dictEventHandlersFinishingUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersFinishingUpload[controlId] -= eventHandler;
				// M.H. 23 Jul 2014 Fix for bug #176113: Memory leaks on the server as page refreshes
				this._dictEventHandlersFinishingUpload.Remove(controlId);
            }
        }

        /// <summary>
        /// Get finishing upload event handler by unique control identifier
        /// </summary>
        /// <param name="controlId"></param>
        /// <returns></returns>
        private EventHandler<UploadFinishingEventArgs> GetFinishingUploadEventHandler(string controlId)
        {
            if (this._dictEventHandlersFinishingUpload.ContainsKey(controlId))
            {
                return this._dictEventHandlersFinishingUpload[controlId];
            }

            return null;
        }
        #endregion

		#region File Uploading Add/Remove/Get Methods
		/// <summary>
		/// Add file uploading event handler in dictionary
		/// </summary>
		/// <param name="controlId"></param>
		/// <param name="eventHandler"></param>
		public void AddFileUploadingEventHandler(string controlId, EventHandler<FileUploadingEventArgs> eventHandler)
		{
			// M.H. 23 Jul 2014 Fix for bug #176113: Memory leaks on the server as page refreshes
			this.RemoveFileUploadingEventHandler(controlId, eventHandler);
			this._dictEventHandlersFileUploading.Add(controlId, eventHandler);
		}

		/// <summary>
		/// Remove file uploading event handler from dictionary
		/// </summary>
		/// <param name="controlId"></param>
		/// <param name="eventHandler"></param>
		public void RemoveFileUploadingEventHandler(string controlId, EventHandler<FileUploadingEventArgs> eventHandler)
		{
			if (this._dictEventHandlersFileUploading.ContainsKey(controlId))
			{
				this._dictEventHandlersFileUploading[controlId] -= eventHandler;
				// M.H. 23 Jul 2014 Fix for bug #176113: Memory leaks on the server as page refreshes
				this._dictEventHandlersFileUploading.Remove(controlId);
			}
		}

		/// <summary>
		/// Get file uploading event handler by unique control identifier
		/// </summary>
		/// <param name="controlId"></param>
		/// <returns></returns>
		private EventHandler<FileUploadingEventArgs> GetFileUploadingEventHandler(string controlId)
		{
			if (this._dictEventHandlersFileUploading.ContainsKey(controlId))
			{
				return this._dictEventHandlersFileUploading[controlId];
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
        public void AddFinishedUploadEventHandler(string controlId, EventHandler<UploadFinishedEventArgs> eventHandler)
        {
			// M.H. 23 Jul 2014 Fix for bug #176113: Memory leaks on the server as page refreshes
            this.RemoveFinishedUploadEventHandler(controlId, eventHandler);
            this._dictEventHandlersFinishedUpload.Add(controlId, eventHandler);
        }

        /// <summary>
        /// Remove finished upload event handler from dictionary
        /// </summary>
        /// <param name="controlId"></param>
        /// <param name="eventHandler"></param>
        public void RemoveFinishedUploadEventHandler(string controlId, EventHandler<UploadFinishedEventArgs> eventHandler)
        {
            if (this._dictEventHandlersFinishedUpload.ContainsKey(controlId))
            {
                this._dictEventHandlersFinishedUpload[controlId] -= eventHandler;
				// M.H. 23 Jul 2014 Fix for bug #176113: Memory leaks on the server as page refreshes
				this._dictEventHandlersFinishedUpload.Remove(controlId);
            }
        }

        /// <summary>
        /// Get finished upload event handler from dictionary by unique control identifier
        /// </summary>
        /// <param name="controlId"></param>
        /// <returns></returns>
        private EventHandler<UploadFinishedEventArgs> GetFinishedUploadEventHandler(string controlId)
        {
            if (this._dictEventHandlersFinishedUpload.ContainsKey(controlId))
            {
                return this._dictEventHandlersFinishedUpload[controlId];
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
