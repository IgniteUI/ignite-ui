using System;
using System.IO;
using System.Diagnostics;
using Microsoft.Extensions.PlatformAbstractions;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{
    internal class FileWriter:IDisposable
    {

        #region Members
        string _fileName;
        string _directoryPath;
        string _fullTemporaryFileName;
        Stream _stream = null;
        string _originalFileName;
        // int _lengthTmpFileExtension = 8;
        FileSaveType _fileTypeSaveStream = FileSaveType.FileStream;
        bool _isDisposed = false;
        string _key;
        private ApplicationEnvironment _appEnvironment;
        #endregion

        #region Properties
        /// <summary>
        /// File name property
        /// </summary>
        internal string FileName
        {
            get
            {
                return this._fileName;
            }
            set
            {
                this._fileName = value;
            }
        }

        /// <summary>
        /// The type of saving file - as filestrea, as memory stream, etc.
        /// </summary>
        internal FileSaveType SaveTypeStream
        {
            get
            {
                return this._fileTypeSaveStream;
            }
            set
            {
                this._fileTypeSaveStream = value;
            }
        }

        /// <summary>
        /// Get the file stream
        /// </summary>
        internal Stream FileStream
        {
            get
            {
                return this._stream;
            }
            set
            {
                this._stream = value;
            }
        }


        /// <summary>
        /// Analyze and get folder path from the configuration
        /// First check if the folder exists and if not then set it as Server.MapPath
        /// Add at the of the path \
        /// </summary>
        internal string DirectoryPath
        {
            get
            {
                if (string.IsNullOrEmpty(this._directoryPath))
                {
                    string path = UploadSettings.GetUploadPath;//System.Web.Configuration.WebConfigurationManager.AppSettings["UploadPath"];
                    string pathSeparator = Path.DirectorySeparatorChar.ToString();
                    if (Directory.Exists(path))
                    {
                        this._directoryPath = path;
                    }
                    else {
                      
                        if (path.Contains("~/"))
                        {
                            path= path.Replace("~/", "//");
                        }
                        this._directoryPath = Directory.GetCurrentDirectory() + path;
                    }
                    if (!string.IsNullOrEmpty(this._directoryPath) && !this._directoryPath.EndsWith(pathSeparator.ToString()))
                    {
                        this._directoryPath = String.Format("{0}{1}", _directoryPath,pathSeparator);
                    }
                }

                return _directoryPath;
            }

        }
#endregion

#region Constructors
        /// <summary>
        /// Initialize the unique identifier of the file
        /// </summary>
        /// <param name="key"></param>
        internal FileWriter(string key)
        {
            this._key = key;
        }


        public FileWriter(string key, ApplicationEnvironment appEnvironment)
        {
            this._key = key;
            this._appEnvironment = appEnvironment;          
        }
        #endregion

        #region Internal Methods For Manipulating Files - Editing/Saving/Deleting
        /// <summary>
        /// Start Saving files with specified filename in the directory path (get from configuration file)
        /// On error save the file 
        /// </summary>
        /// <param name="fileName"></param>
        /// <returns></returns>
        internal string StartFile(string fileName)
        {
            string tmpFileName = string.Empty;

            this._originalFileName = fileName;
            this._fileName = System.IO.Path.GetRandomFileName();// string.Format("{0}.{1}", fileName, System.IO.Path.GetRandomFileName()); // this.GenerateRandomString(this._lengthTmpFileExtension)
            tmpFileName = this._fileName;
            //DirectoryPath = (DIRECTORYPATH);
            this._fullTemporaryFileName = string.Format("{0}{1}", DirectoryPath, this._fileName);

            this._fileTypeSaveStream = UploadSettings.FileSaveTypeStream;

            try
            {
                if (this._fileTypeSaveStream == FileSaveType.FileStream) 
                {
                    this._stream = new FileStream(this._fullTemporaryFileName, FileMode.Create);
                }
                else if (this._fileTypeSaveStream == FileSaveType.MemoryStream) 
                {
                    
                    this._stream = new System.IO.MemoryStream();
                }
            }
            catch (Exception ex)
            {
                Trace.TraceError("Could not start writing file. Thrown exception: {0}", ex.Message);
                this.SetError(FileError.InternalExceptionFileStarting);
            }
            return tmpFileName;
        }

        /// <summary>
        /// Write the specified byte array chunk
        /// </summary>
        /// <param name="array"></param>
        /// <param name="offset"></param>
        /// <param name="count"></param>
        /// <returns></returns>
        internal bool Write(byte[] array, int offset, int count)
        {
            bool success = true;
            try
            {
                _stream.Write(array, offset, count);
            }
            catch (Exception ex)
            {
                Trace.TraceError("Could not write file. Thrown exception: {0}", ex.Message);
                success = false;
                //_stream.Dispose();
                this.Dispose();
                this.SetError(FileError.InternalExceptionFileWriting);
            }
            return success;
            //_stream.Flush();
        }

        /// <summary>
        /// Delete temporary file which is used for saving
        /// </summary>
        internal void DeleteTemporaryFile()
        {
            this.DeleteFile(this._fullTemporaryFileName);
        }

        /// <summary>
        /// Delete the file
        /// </summary>
        internal void DeleteFile(string fileName)
        {
            try
            {
                if (File.Exists(fileName))
                    File.Delete(fileName);
            }
            catch (Exception ex)
            {
                Trace.TraceError("Could not delete file {0}. Thrown exception: {1}", fileName, ex.Message);
                this.SetError(FileError.InternalExceptionFileDeleting);
            }
        }

        /// <summary>
        /// Save the file as renaming it from temporary file name to its original filename
        /// </summary>
        internal void SaveFile()
        {
            //we should rename the file if the file does not exist otherwise overwrite
            string originalFullPath = String.Format("{0}{1}", DirectoryPath, this._originalFileName);
            
            if (!File.Exists(this._fullTemporaryFileName))
            {
                return;
            }

            if (File.Exists(originalFullPath))
            {
                //overwrite
                this.DeleteFile(originalFullPath);
            }

            try
            {
                File.Move(this._fullTemporaryFileName, originalFullPath);
            }
            catch (Exception ex)
            {
                Trace.TraceError("Could not rename file from temporary to original filename. Thrown exception: {0}", ex.Message);
            }
            this.DeleteFile(this._fullTemporaryFileName);
            
        }

        /// <summary>
        /// If fileStream is not disposed and is not null - free its resources
        /// </summary>
        /// 
        public void Dispose()
        {
            using (this._stream)
            {
                if (this._stream != null && !this._isDisposed)
                {
                    this._isDisposed = true;                 
                }        
              
            }
        }
#endregion

#region Private Methods
        /// <summary>
        /// Set for the specified file specific error
        /// </summary>
        /// <param name="error"></param>
        private void SetError(FileError error)
        {
            UploadProgressManager.Instance.SetError(error, _key);
        }
#endregion
    }
}
