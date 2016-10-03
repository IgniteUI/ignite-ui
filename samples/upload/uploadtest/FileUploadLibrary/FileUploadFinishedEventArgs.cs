using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel;

namespace igFileUploader_prototype
{
    /// <summary>
    /// EventArguments class initialized when file is finished
    /// </summary>
    public class FileUploadFinishedEventArgs : FileUploadBaseEventArgs
    {
        /// <summary>
        /// Returns MIME type of the uploading file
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
        /// Initialized FileUploadInfo of the uploaded file
        /// </summary>
        /// <param name="fi"></param>
        public FileUploadFinishedEventArgs(FileUploadInfo fi)
            : base(fi)
        {            
        }
    }
}
