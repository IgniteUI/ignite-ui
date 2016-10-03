using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel;

namespace igFileUploader_prototype
{
    /// <summary>
    /// Base class for file upload cancellable event arguments
    /// </summary>
    public class FileUploadCancellableBaseEventArgs : CancelEventArgs, IFileUploadEventArgs
    {
        #region Members
        protected FileUploadInfo _fileInfo;
        protected FileUploadBaseEventArgs _baseEventArgs;
        #endregion

        #region Properties
        /// <summary>
        /// Returns size of the uploading file
        /// </summary>
        public long FileSize
        {
            get
            {
                return this._baseEventArgs.FileSize;
            }
        }

        /// <summary>
        /// Returns status of the uploading file
        /// </summary>
        public FileUploadStatus FileStatus
        {
            get
            {
                return this._baseEventArgs.FileStatus;
            }
        }

        /// <summary>
        /// Returns name of the uploading file
        /// </summary>
        public string FileName
        {
            get
            {
                return this._baseEventArgs.FileName;
            }
        }

        /// <summary>
        /// Returns folder path of the uploading file where the file is saved
        /// </summary>
        public string FolderPath
        {
            get
            {
                return this._baseEventArgs.FolderPath;
            }
        }

        #endregion

        #region Constructors

        /// <summary>
        /// Setting FileUploadInfo and initialize baseEventArgs
        /// </summary>
        /// <param name="fi"></param>
        public FileUploadCancellableBaseEventArgs(FileUploadInfo fi)
        {
            this._fileInfo = fi;
            this._baseEventArgs = new FileUploadBaseEventArgs(this._fileInfo);
        }
        #endregion
    }
}
