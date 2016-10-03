using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel;

namespace igFileUploader_prototype
{
    internal interface IFileUploadEventArgs
    {
        long FileSize { get; }
        FileUploadStatus FileStatus { get; }
        string FileName { get; }
        string FolderPath { get; }
    }
    
    /// <summary>
    /// Represents Base Class for EventArgs
    /// All non cancellable EventArgs classes should extend it
    /// </summary>
    public class FileUploadBaseEventArgs : EventArgs, IFileUploadEventArgs
    {
        #region Members
        protected FileUploadInfo _fileInfo;
        #endregion

        #region Properties

        /// <summary>
        /// Get file size
        /// </summary>
        public long FileSize
        {
            get
            {
                if (this._fileInfo == null)
                    return 0;
                return this._fileInfo.FileSize;
            }
        }

        /// <summary>
        /// Get file status of the uploading file
        /// </summary>
        public FileUploadStatus FileStatus
        {
            get
            {
                if (this._fileInfo == null)
                    return FileUploadStatus.NoSuchFile;

                return this._fileInfo.FileStatus;
            }
        }

        /// <summary>
        /// Get file name of the uploading file
        /// </summary>
        public string FileName
        {
            get
            {
                if (this._fileInfo == null)
                    return String.Empty;
                return this._fileInfo.FileName;
            }
        }

        /// <summary>
        /// Get folder path where the file is uploading
        /// </summary>
        public string FolderPath
        {
            get
            {
                if (this._fileInfo == null)
                    return String.Empty;
                return this._fileInfo.FolderPath;
            }
        }

        /// <summary>
        /// Get file error - by default it is None
        /// </summary>
        public FileError FileError
        {
            get
            {
                if (this._fileInfo == null)
                    return FileError.None;
                return this._fileInfo.Error;
            }
        }

        #endregion

        #region Constructors
        /// <summary>
        /// Initialize internal FileUploadingInfo
        /// </summary>
        /// <param name="fi"></param>
        public FileUploadBaseEventArgs(FileUploadInfo fi)
        {
            this._fileInfo = fi;
        }
        #endregion
    }
}
