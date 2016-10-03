using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace igFileUploader_prototype
{
    public class FileUploadingInfo
    {
        #region Members
        long _uploadedBytes = 0;
        long _fileSize = 0;//in bytes
        string _fileName = "";
        string _tmpFileName = "";
        string _folderPath = "";
        FileUploadModes _status = FileUploadModes.NotStarted;
        RequestProcessor _rp;
        FileError _error = FileError.None;
        string _controlId;
        bool _isServerSideCancelled = false;
        string _MIMEType = "";
        #endregion

        #region Properties
        internal string ControlId
        {
            get
            { 
                return this._controlId;
            }
        }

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

        public bool ServerSideCancelled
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

        public string FolderPath
        {
            get
            {
                return this._folderPath;
            }
            internal set
            {
                this._folderPath= value;
            }
        }

        public long UploadedBytes
        {
            get
            {
                return this._uploadedBytes;
            }
        }

        public FileUploadModes FileStatus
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

        public double GetUploadPercentage
        {
            get
            {
                if (this._fileSize == 0)
                    return 0;
                return this._uploadedBytes / this._fileSize;
            }
        }

        public string FileName
        {
            get
            {
                return this._fileName;
            }
        }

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

        public long FileSize
        {
            get
            {
                return this._fileSize;
            }
        }

        #endregion

        #region Constructors
        internal FileUploadingInfo(string fileName, long fileSize, long currentlyUploadedFiles, string controlId)
        {
            if (currentlyUploadedFiles > 0)
            {
                this._uploadedBytes = currentlyUploadedFiles;
            }           
            this._controlId = controlId;
            this._fileSize = fileSize;
            this._fileName = fileName;
        }
        #endregion

        #region Internal Methods
        /// <summary>
        /// Add uploaded bytes
        /// </summary>
        /// <param name="bytesUploaded">bytes of the chunk which are processed and saved from filewriter</param>
        internal void SetUploadSize(int bytesUploaded)
        {
            this._uploadedBytes += bytesUploaded;
        }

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
                this._rp.SetCancelUpload();
            }
        } 
        #endregion
    }
}
