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
    public class UploadFinishingEventArgs : UploadCancellableBaseEventArgs
    {
        #region Properties

        /// <summary>
        /// Get stream of the uploading file
        /// </summary>
        public Stream FileStream
        {
            get
            {
                return this._fileInfo.FileStream;
            }
        }
        #endregion

        #region Constructors
        /// <summary>
        /// Initialize UploadingInfo
        /// </summary>
        /// <param name="fi"></param>
        public UploadFinishingEventArgs(UploadInfo fi)
            : base(fi)
        {
        }
        #endregion
    }
}
