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
    /// Base class for file upload cancellable event arguments
    /// </summary>
    public class UploadCancellableBaseEventArgs : CancelEventArgs, IUploadEventArgs
    {
        #region Members
        /// <summary>
        /// File upload info object
        /// </summary>
        protected UploadInfo _fileInfo;
        /// <summary>
        /// File upload Base Event Arguments object
        /// </summary>
        protected UploadBaseEventArgs _baseEventArgs;
        /// <summary>
        /// Server Message
        /// </summary>
        protected string _serverMessage = string.Empty;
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
		/// Get temporary file name
		/// </summary>
		public string TemporaryFileName
		{
			get
			{
				if (this._fileInfo == null)
					return String.Empty;
				return this._fileInfo.TemporaryFileName;
			}
		}

        /// <summary>
        /// Returns status of the uploading file
        /// </summary>
        public UploadStatus FileStatus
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
        /// Returns folder path of the uploading file where the file is saved
        /// </summary>
        public string FolderPath
        {
            get
            {
                return this._baseEventArgs.FolderPath;
            }
        }

        /// <summary>
        /// Get MIME Type of the uploading file 
        /// </summary>
        public string MimeType
        {
            get
            {
                return this._baseEventArgs.MimeType;
            }
        }

        /// <summary>
        /// Set or get server message which is sent to client-side.
        /// </summary>
        public string ServerMessage
        {
            get
            {
				return this._baseEventArgs.ServerMessage;
            }
            set
            {
                this._baseEventArgs.ServerMessage = value;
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
				return this._baseEventArgs.AdditionalDataFields;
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
        /// Setting UploadInfo and initialize baseEventArgs
        /// </summary>
        /// <param name="fi"></param>
        public UploadCancellableBaseEventArgs(UploadInfo fi)
        {
            this._fileInfo = fi;
            this._baseEventArgs = new UploadBaseEventArgs(this._fileInfo);
        }
        #endregion
    }
}
