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
    /// Class for file upload starting event arguments
    /// </summary>
    public class UploadStartingEventArgs : UploadCancellableBaseEventArgs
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
        /// Initialize file upload starting events with file uploading information
        /// </summary>
        /// <param name="fi"></param>
        public UploadStartingEventArgs(UploadInfo fi)
            : base(fi)
        {
        }
        #endregion
    }
}
