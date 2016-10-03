using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel;

namespace igFileUploader_prototype
{
    /// <summary>
    /// Class for file upload starting event arguments
    /// </summary>
    public class FileUploadStartingEventArgs : FileUploadCancellableBaseEventArgs
    {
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
        /// Initialize file upload starting events with file uploading information
        /// </summary>
        /// <param name="fi"></param>
        public FileUploadStartingEventArgs(FileUploadInfo fi)
            : base(fi)
        {            
        }
    }
}
