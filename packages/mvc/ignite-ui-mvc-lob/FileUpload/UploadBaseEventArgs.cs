using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Represents interface for uploading arguments - includes basic properties like file size, file name, uploading status, etc.
    /// </summary>
    public interface IUploadEventArgs
    {
        /// <summary>
        /// Size of the file in bytes
        /// </summary>
        long FileSize { get; }
        /// <summary>
        /// Get uploaded bytes
        /// </summary>
        long UploadedBytes { get; }
        /// <summary>
        /// Get file status of the uploading file
        /// </summary>
        UploadStatus FileStatus { get; }
        /// <summary>
        /// Get file name of the uploading file
        /// </summary>
        string FileName { get; }
        /// <summary>
        /// Get folder path where the file is uploading
        /// </summary>
        string FolderPath { get; }
		/// <summary>
		/// Get or set server message which is sent to the client
		/// </summary>
		string ServerMessage { get; set; }
		/// <summary>
		/// Gets the additional data fields that could be submitted while uploading the file. It returns dictionary which has as a key - the name of the submitted data field and as a value - the value of the data field
		/// </summary>
		/// <value>
		/// The additional data fields.
		/// </value>
		List<AdditionalDataField> AdditionalDataFields { get; }
    }
    
    /// <summary>
    /// Represents Base Class for EventArgs
    /// All non cancellable EventArgs classes should extend it
    /// </summary>
    public class UploadBaseEventArgs : EventArgs, IUploadEventArgs
    {
        #region Members
        /// <summary>
        /// UploadInfo object
        /// </summary>
        protected UploadInfo _fileInfo;
		/// <summary>
		/// The server message sent to the client(if set)
		/// </summary>
		private string _serverMessage = string.Empty;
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
        public UploadStatus FileStatus
        {
            get
            {
                if (this._fileInfo == null)
                    return UploadStatus.NoSuchFile;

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
        /// Get uploaded bytes
        /// </summary>
        public long UploadedBytes
        {
            get
            {
                if (this._fileInfo == null)
                    return 0;
                return this._fileInfo.UploadedBytes;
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

        /// <summary>
        /// Get MIME type of the uploading file
        /// </summary>
        public string MimeType
        { 
            get
            {
                if (this._fileInfo == null)
                    return string.Empty;
                return this._fileInfo.MimeType;
            }
        }
		/// <summary>
		/// Set or get server message which is sent to client-side.
		/// </summary>
		public string ServerMessage
		{
			get
			{
				return this._serverMessage;
			}
			set
			{
				this._serverMessage = value;
			}
		}
		/// <summary>
		/// Gets the additional data fields that could be submitted while uploading the file. It returns dictionary which has as a key - the name of the submitted data field and as a value - the value of the data field
		/// </summary>
		/// <value>
		/// The additional data fields.
		/// </value>
		public List<AdditionalDataField> AdditionalDataFields
		{
			get
			{
				if (this._fileInfo == null || this._fileInfo.AdditionalDataFields == null)
				{
					return null;
				}
				return this._fileInfo.AdditionalDataFields;
			}
		}
		/// <summary>
		/// Gets the file information.
		/// </summary>
		/// <value>
		/// The file information.
		/// </value>
		public UploadInfo FileInfo
		{
			get
			{
				return this._fileInfo;
			}
		}
        #endregion

        #region Constructors
        /// <summary>
        /// Initialize internal UploadingInfo
        /// </summary>
        /// <param name="fi"></param>
        public UploadBaseEventArgs(UploadInfo fi)
        {
            this._fileInfo = fi;
			// M.H. 14 May 2015 Fix for bug 193104: The server message is always the one from the last fired server event.
			// if servermessage is not empty in uploadInfo then use it as default value.
			// Example: if in UploadStarting event handler serverMessage is set then in other event handlers(UploadFinishing/UploadiFinished) the server message will be populated 
			// In this way each event handler has the info about serverMessage if it is set in previous event handler
			if (fi != null && !string.IsNullOrEmpty(fi.ServerMessage)) 
			{
				this._serverMessage = fi.ServerMessage;
			}
        }
        #endregion
    }
}
