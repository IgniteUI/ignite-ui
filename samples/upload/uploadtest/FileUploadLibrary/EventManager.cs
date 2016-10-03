using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace igFileUploader_prototype
{

    public class FileUploadEventArgs : EventArgs 
    {
        FileUploadingInfo _fileInfo;

        public FileUploadEventArgs(FileUploadingInfo fileInfo)
        {
            this._fileInfo = fileInfo;
        }

        public FileUploadingInfo FileInfo
        {
            get
            {
                return this._fileInfo;
            }
        }
    }

    public class FileUploadEvents
    {
        #region Members
        string _id;
        public event StartFileUploadEventHandler FileStarted;
        public event EndFileUploadEventHandler FileUploaded;
        #endregion

        #region Constructos
        public FileUploadEvents(string id) 
        {
            this._id = id;
        }

        public void OnFileStarted(EventArgs e) {
            if (FileStarted != null)
            {
                FileStarted(this, e);
            }
        }

        public void OnFileUploaded(FileUploadEventArgs e)
        {
            if (FileUploaded != null)
            { 
                FileUploaded(this, e);
            }
        }


        #endregion
    }

    public class EventManagerFactory
    {
        private static volatile EventManagerFactory instance;
        Dictionary<string, FileUploadEvents> _FileUploadEvents = new Dictionary<string, FileUploadEvents>();

        #region Constructors
        private EventManagerFactory() { }
        #endregion

        #region Public properties
        public static EventManagerFactory Instance
        {
            get
            {
                if (instance == null)
                {
                    //lock (syncRoot)
                    //{
                    //    if (instance == null)
                    instance = new EventManagerFactory();
                    //}
                }

                return instance;
            }
        }
        #endregion

        #region Public Methods Manipulating fileupload dictionary
        public FileUploadEvents GetFileUploadEvent(string key)
        {
            FileUploadEvents fp;

            if (_FileUploadEvents.ContainsKey(key))
            {
                fp = _FileUploadEvents[key];
            }
            else
            {
                fp = new FileUploadEvents(key);
                _FileUploadEvents.Add(key, fp);
            }

            return fp;
        }

        public void RemoveFileUploadEvent(string key)
        {
            if (_FileUploadEvents.ContainsKey(key))
            {
                _FileUploadEvents.Remove(key);
            }
        }         
        #endregion
    }   
}
