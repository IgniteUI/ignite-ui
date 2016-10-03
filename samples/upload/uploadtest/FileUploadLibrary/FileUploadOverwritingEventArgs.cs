using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel;

namespace igFileUploader_prototype
{
    /// <summary>
    /// Class for file upload overwriting event arguments
    /// </summary>
    public class FileUploadOverwritingEventArgs : FileUploadCancellableBaseEventArgs
    {
        /// <summary>
        /// Get MIME type of the uploading file
        /// </summary>
        public string MIMEType
        {
            get
            {
                if (this._fileInfo == null)
                    return String.Empty;
                return this._fileInfo.MIMEType;
            }
        }

        /// <summary>
        /// Initialize file upload overwriting event arguments
        /// </summary>
        /// <param name="fi"></param>
        public FileUploadOverwritingEventArgs(FileUploadInfo fi)
            : base(fi)
        {            
        }
    }
}
