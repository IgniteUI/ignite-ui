using System;
using System.Collections.Generic;
using System.Text;
using System.ComponentModel;
using System.IO;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// EventArguments class initialized when the whole request of the file is processed and it should be saved from temporary file to original file
    /// Cancellable event argument
    /// </summary>
    public class FileUploadingEventArgs : UploadCancellableBaseEventArgs
    {
		byte[] _fileChunk;

        #region Properties
        /// <summary>
        /// Get file chunk of the uploaded file
        /// </summary>
        public byte[] FileChunk
        {
            get
            {
                return this._fileChunk;
            }
        }
        #endregion

        #region Constructors
        /// <summary>
		/// Initialize UploadingInfo and fileChunk
        /// </summary>
        /// <param name="fi"></param>
        /// <param name="fileChunk"></param>
		public FileUploadingEventArgs(UploadInfo fi, byte[] fileChunk)
            : base(fi)
        {
			this._fileChunk = fileChunk;
        }
        #endregion
    }
}
