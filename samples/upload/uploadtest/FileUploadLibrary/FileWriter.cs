using System;
using System.IO;
using System.Diagnostics;
using System.Text;

namespace igFileUploader_prototype
{
    internal class FileWriter:IDisposable
    {
        #region Members
        string _fileName;
        string _directoryPath;
        string _fullFileName;
        FileStream _fileStream = null;
        string _allowedChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
        string _originalFileName;
        int _lengthTmpFileExtension = 8;
        //TODO get from config file
        bool _isDisposed = false;
        string _key;
        #endregion

        #region Properties
        /// <summary>
        /// File name property
        /// </summary>
        internal string FileName
        {
            get
            {
                return _fileName;
            }
            set
            {
                _fileName = value;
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
                if (string.IsNullOrEmpty(_directoryPath))
                {
                    string path = Settings.GetFileUploadPath;
                    if (Directory.Exists(path))
                    {
                        _directoryPath = path;
                    }
                    else
                    {
                        _directoryPath = System.Web.HttpContext.Current.Server.MapPath(path);
                    }
                    if (!_directoryPath.EndsWith("\\"))
                    {
                        _directoryPath = String.Format("{0}\\", _directoryPath);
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
            _key = key;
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
            string tmpFileName = "";

            this._originalFileName = fileName;
            this._fileName = System.IO.Path.GetRandomFileName();// string.Format("{0}.{1}", fileName, System.IO.Path.GetRandomFileName()); // this.GenerateRandomString(this._lengthTmpFileExtension)
            tmpFileName = this._fileName;
            //DirectoryPath = (DIRECTORYPATH);
            this._fullFileName = string.Format("{0}{1}", DirectoryPath, this._fileName);
            try
            {
                this._fileStream = new FileStream(this._fullFileName, FileMode.Create);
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
                _fileStream.Write(array, offset, count);

            }
            catch (Exception ex)
            {
                Trace.TraceError("Could not write file. Thrown exception: {0}", ex.Message);
                success = false;
                //_fileStream.Dispose();
                this.Dispose();
                this.SetError(FileError.InternalExceptionFileWriting);
            }
            return success;
            //_fileStream.Flush();
        }

        /// <summary>
        /// Delete temporary file which is used for saving
        /// </summary>
        internal void DeleteTemporaryFile()
        {
            this.DeleteFile(this._fullFileName);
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
            string originalFullPath = String.Format("{0}{1}", DirectoryPath, _originalFileName);
            bool isToOverwriteFile = true;
            
            if (!File.Exists(this._fullFileName))
            {
                return;
            }

            if (File.Exists(originalFullPath))
            {
                isToOverwriteFile = UploadProgressManager.Instance.GetOverwritingFile(this._key);

                if (!isToOverwriteFile)
                {
                    // delete temporary file
                    this.DeleteFile(this._fullFileName);
                    //File.Delete(this._fullFileName);
                    return;
                }

                //overwrite
                this.DeleteFile(originalFullPath);
            }

            File.Move(this._fullFileName, originalFullPath);
            this.DeleteFile(this._fullFileName);
            
        }

        /// <summary>
        /// If fileStream is not disposed and is not null - free its resources
        /// </summary>
        /// 
        public void Dispose()
        {
            if (_fileStream != null && !_isDisposed)
            {
                _isDisposed = true;
                _fileStream.Flush();
                _fileStream.Close();
                _fileStream.Dispose();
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
