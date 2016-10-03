using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel;

namespace igFileUploader_prototype
{
    /// <summary>
    /// EventArguments class initialized when the whole request of the file is processed and it should be saved from temporary file to original file
    /// Cancellable event argument
    /// </summary>
    public class FileUploadFinishingEventArgs : FileUploadCancellableBaseEventArgs
    {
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
        /// Returns MIME type of the file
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
        /// Initialize FileUploadingInfo
        /// </summary>
        /// <param name="fi"></param>
        public FileUploadFinishingEventArgs(FileUploadInfo fi)
            : base(fi)
        {
        }
    }
}
