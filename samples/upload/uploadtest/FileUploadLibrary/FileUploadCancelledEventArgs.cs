using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel;

namespace igFileUploader_prototype
{
    /// <summary>
    /// EventArguments class initialized when file is cancelled
    /// </summary>
    public class FileUploadCancelledEventArgs : FileUploadBaseEventArgs
    {
        /// <summary>
        /// Returns currently uploaded bytes
        /// </summary>
        public long UploadedBytes
        {
            get
            {
                return _fileInfo.UploadedBytes;
            }
        }

        /// <summary>
        /// Returns MIMEType of the uploading file
        /// </summary>
        public string MimeType
        {
            get
            {
                if (this._fileInfo == null)
                    return String.Empty;
                return this._fileInfo.MIMEType;
            }
        }

        /// <summary>
        /// Returns temporary file name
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
        /// Initialize FileUploadingInfo
        /// </summary>
        /// <param name="fi"></param>
        public FileUploadCancelledEventArgs(FileUploadInfo fi)
            : base(fi)
        {            
        }
    }
}
