using System;

namespace igFileUploader_prototype
{
    /// <summary>
    /// Represents file which is uploading - its file size, uploaded bytes, filename, etc.
    /// </summary>
    public class FileUploadInfo
    {
        #region Members
        bool _isServerSideCancelled = false;

        long    _uploadedBytes = 0, 
                _fileSize = 0;// in bytes
        
        string  _fileName = "", 
                _tmpFileName = "",
                _folderPath = "",
                _controlId,
                _MIMEType = "";

        FileUploadStatus _status = FileUploadStatus.NotStarted;
        RequestProcessor _rp;
        FileError _error = FileError.None;                        
        #endregion

        #region Properties
        /// <summary>
        /// Get Unique Identifier of the control
        /// </summary>
        internal string ControlId
        {
            get
            {
                return this._controlId;
            }
        }

        /// <summary>
        /// Get MIME type of the uploading file
        /// </summary>
        public string MIMEType
        {
            get
            {
                return this._MIMEType;
            }
            internal set
            {
                this._MIMEType = value;
            }
        }

        /// <summary>
        /// Check if file upload is cancelled by server side
        /// </summary>
        public bool IsServerSideCancelled
        {
            get
            {
                return this._isServerSideCancelled;
            }
            internal set
            {
                this._isServerSideCancelled = value;
            }
        }

        /// <summary>
        /// Get temporary file name - when file is uploading it is saved with temporary file name
        /// </summary>
        public string TemporaryFileName
        {
            get
            {
                return this._tmpFileName;
            }
            internal set
            {
                this._tmpFileName = value;
            }
        }

        /// <summary>
        /// Get folder path where the file is saved while uploading
        /// </summary>
        public string FolderPath
        {
            get
            {
                return this._folderPath;
            }
            internal set
            {
                this._folderPath = value;
            }
        }

        /// <summary>
        /// Get currently uploaded bytes
        /// </summary>
        public long UploadedBytes
        {
            get
            {
                return this._uploadedBytes;
            }
            set
            {
                this._uploadedBytes = value;
            }
        }

        /// <summary>
        /// Get file status of the uploading file
        /// </summary>
        public FileUploadStatus FileStatus
        {
            get
            {
                return this._status;
            }
            internal set
            {   
                this._status = value;
            }
        }

        /// <summary>
        /// Get file name of the uploading file
        /// </summary>
        public string FileName
        {
            get
            {
                return this._fileName;
            }
        }

        /// <summary>
        /// Get file error status
        /// </summary>
        public FileError Error
        {
            get
            {
                return this._error;
            }
            internal set
            {
                this._error = value;
                if (this._error != FileError.None)
                {
                    this._rp.IsError = true;
                }
            }
        }

        /// <summary>
        /// Get total file size in bytes of the uploading file
        /// </summary>
        public long FileSize
        {
            get
            {
                return this._fileSize;
            }
        }

        #endregion

        #region Constructors
        /// <summary>
        /// Initialize file upload info
        /// </summary>
        /// <param name="fileName"></param>
        /// <param name="fileSize"></param>
        /// <param name="uploadedBytes"></param>
        /// <param name="controlId"></param>
        internal FileUploadInfo(string fileName, long fileSize, long uploadedBytes, string controlId)
        {
            this._uploadedBytes = uploadedBytes;
            this._controlId = controlId;
            this._fileSize = fileSize;
            this._fileName = fileName;
        }
        #endregion

        #region Internal Methods
        /// <summary>
        /// Set inner request processor of the file
        /// </summary>
        /// <param name="rp"></param>
        internal void SetRequestProcessor(RequestProcessor rp)
        {
            // each uploaded file has associated request processor
            if (this._rp != null)
                return;

            this._rp = rp;
        }
        #endregion

        #region Public Methods
        /// <summary>
        /// Cancel upload - set status of the file to cancel and calls request processor to cancel upload
        /// </summary>
        public void CancelUpload()
        {
            // Command methods to communicate with requestprocessor - e.g. cancel upload
            if (this._rp != null)
            {
                this._rp.CancelUpload();
            }
        }
        #endregion
    }
}
