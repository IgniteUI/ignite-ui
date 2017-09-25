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
    /// EventArguments class initialized when file is finished
    /// </summary>
    public class UploadFinishedEventArgs : UploadBaseEventArgs
    {
        #region Properties
        /// <summary>
        /// Get temporary file name(used especially as identifier when save as memory stream is enabled)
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
        /// Get whether upload is canceled by server side event - e.g. UploadStarting, UploadFinishing
        /// </summary>
        public bool IsServerSideCancelled
        {
            get
            {
                if (this._fileInfo == null)
                    return false;

                return this._fileInfo.IsServerSideCancelled;
            }
        }
        #endregion

        #region Constructors
        /// <summary>
        /// Initialized UploadInfo of the uploaded file
        /// </summary>
        /// <param name="fi"></param>
        public UploadFinishedEventArgs(UploadInfo fi)
            : base(fi)
        {
        }
        #endregion
    }
}
