using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.ComponentModel;

namespace igFileUploader_prototype
{

    internal interface IFileUploadEventArgs
    {
        long FileSize { get; }
        FileUploadModes FileStatus { get; }
        string FileName { get; }
        string FolderPath { get; }        
    }

   
    public class FileUploadBaseEventArgs : EventArgs, IFileUploadEventArgs
    {
        #region Members
        FileUploadingInfo _fileInfo;
        #endregion

        #region Properties
        
        public long FileSize
        {
            get
            {
                if (this._fileInfo == null)
                    return 0;
                return this._fileInfo.FileSize;
            }
        }

        public FileUploadModes FileStatus
        {
            get
            {
                if (this._fileInfo == null)
                    return FileUploadModes.NoSuchFile;

                return this._fileInfo.FileStatus;
            }
        }

        public string FileName
        {
            get
            {
                if (this._fileInfo == null)
                    return "";
                return this._fileInfo.FileName;
            }
        }

        public string FolderPath
        {
            get
            {
                if (this._fileInfo == null)
                    return "";
                return this._fileInfo.FolderPath;
            }
        }

        public FileError FileError
        {
            get
            {
                if (this._fileInfo == null)
                    return FileError.None;
                return this._fileInfo.Error;
            }
        }

        #endregion

        #region Constructors
        public FileUploadBaseEventArgs(FileUploadingInfo fi)
        {
            this._fileInfo = fi;
        }
        #endregion
    }

    public class FileUploadCancellableBaseEventArgs: CancelEventArgs, IFileUploadEventArgs
    {
        #region Members
        FileUploadingInfo _fileInfo;
        FileUploadBaseEventArgs _baseEventArgs;
        #endregion

        #region Properties
        public long FileSize
        {
            get
            {
                return this._baseEventArgs.FileSize;
            }
        }

        public FileUploadModes FileStatus
        {
            get
            {
                return this._baseEventArgs.FileStatus;
            }
        }

        public string FileName
        {
            get
            {
                return this._baseEventArgs.FileName;
            }
        }

        public string FolderPath
        {
            get
            {
                return this._baseEventArgs.FolderPath;
            }
        }

        #endregion

        #region Constructors
        public FileUploadCancellableBaseEventArgs(FileUploadingInfo fi)
        {
            this._fileInfo = fi;
            this._baseEventArgs = new FileUploadBaseEventArgs(this._fileInfo);
        }
        #endregion
    }    

    public class FileUploadStartingEventArgs : FileUploadCancellableBaseEventArgs
    {
        FileUploadingInfo _fileInfo;        
        public string TemporaryFileName
        {
            get
            {
                if (this._fileInfo == null)
                    return "";
                return this._fileInfo.TemporaryFileName;
            }
        }

        public FileUploadStartingEventArgs(FileUploadingInfo fi)
            : base(fi)
        {
            this._fileInfo = fi;
        }
    }

    public class FileUploadFinishingEventArgs : FileUploadCancellableBaseEventArgs
    {
        FileUploadingInfo _fileInfo;

        public string TemporaryFileName
        {
            get
            {
                if (this._fileInfo == null)
                    return "";
                return this._fileInfo.TemporaryFileName;
            }
        }

        public string MIMEType
        {
            get
            {
                if (this._fileInfo == null)
                    return "";
                return this._fileInfo.MIMEType;
            }
        }

        public FileUploadFinishingEventArgs(FileUploadingInfo fi)
            : base(fi)
        {
            this._fileInfo = fi;
        }
    }

    public class FileUploadCancelledEventArgs : FileUploadBaseEventArgs
    {
        FileUploadingInfo _fileInfo;
        
        public long UploadedBytes
        {
            get
            {
                return _fileInfo.UploadedBytes;
            }
        }

        public string MIMEType
        {
            get
            {
                if (this._fileInfo == null)
                    return "";
                return this._fileInfo.MIMEType;
            }
        }

        public string TemporaryFileName
        {
            get
            {
                if (this._fileInfo == null)
                    return "";
                return this._fileInfo.TemporaryFileName;
            }
        }

        public FileUploadCancelledEventArgs(FileUploadingInfo fi)
            : base(fi)
        {
            this._fileInfo = fi;
        }
    }

    public class FileUploadOverwritingEventArgs: FileUploadCancellableBaseEventArgs
    {
        FileUploadingInfo _fileInfo;
        
        public string MIMEType
        {
            get
            {
                if (this._fileInfo == null)
                    return "";
                return this._fileInfo.MIMEType;
            }
        }

        public FileUploadOverwritingEventArgs(FileUploadingInfo fi)
            : base(fi)
        {
            this._fileInfo = fi;
        }
    }

    public class FileUploadFinishedEventArgs : FileUploadBaseEventArgs
    {
        FileUploadingInfo _fileInfo;

        public string MIMEType
        {
            get
            {
                if (this._fileInfo == null)
                    return "";
                return this._fileInfo.MIMEType;
            }
        }

        public FileUploadFinishedEventArgs(FileUploadingInfo fi)
            : base(fi)
        {
            this._fileInfo = fi;
        }
    }
}
