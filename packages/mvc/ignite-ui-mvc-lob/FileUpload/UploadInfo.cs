using System;
using System.IO;
using System.Collections.Generic;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Represents file which is uploading - its file size, uploaded bytes, filename, etc.
    /// </summary>
    [Serializable]
    public class UploadInfo
    {
        #region Members
        bool _isServerSideCancelled = false;

        long    _uploadedBytes = 0, 
                _fileSize = 0;// in bytes
        
        string  _fileName = string.Empty, 
                _tmpFileName = string.Empty,
                _folderPath = string.Empty,
                _controlId,
                _MimeType = string.Empty,
                _serverMessage = string.Empty;
		UploadStatus _status = UploadStatus.NotStarted;
        [NonSerialized]
        RequestProcessor _rp;
        FileError _error = FileError.None;                        
        #endregion

        #region Properties		
		/// <summary>
		/// Gets the additional data fields that could be submitted while uploading the file. It returns dictionary which has as a key - the name of the submitted data field and as a value - the value of the data field
		/// If the browser supports HTML5 file API - like latest versions of Chrome, Mozilla FF, IE - data fields(like username) are added to the FormData object which is sent to the server via XMLHttpRequest object
		/// If the browser does NOT support HTML5 file API - like older versions of IE - IE10 and earlier - then these values are added as hidden fields to the form(that contains uploading file and is submitted to the server)
		/// These fields are inside the header of the http request
		/// </summary>
		/// <value>
		/// The additional data fields.
		/// </value>
		public List<AdditionalDataField> AdditionalDataFields
		{
			get;
			internal set;
		}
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
        /// server message which is sent to the client.
        /// </summary>
        public string ServerMessage
        {
            get
            {
                return this._serverMessage;
            }
            internal set
            {
                this._serverMessage = value;
            }
        }

        /// <summary>
        /// Get MIME type of the uploading file
        /// </summary>
        public string MimeType
        {
            get
            {
                return this._MimeType;
            }
            internal set
            {
                this._MimeType = value;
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
            internal set
            {
                this._uploadedBytes = value;
            }
        }

        /// <summary>
        /// Get file status of the uploading file
        /// </summary>
        public UploadStatus FileStatus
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
                if (this._error != FileError.None && this._rp != null)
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

        /// <summary>
        /// Get stream of the uploading file
        /// </summary>
        public Stream FileStream
        {
            get
            {
                return this._rp.FileStream;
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
        public UploadInfo(string fileName, long fileSize, long uploadedBytes, string controlId)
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
