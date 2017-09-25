using System;
using System.Configuration;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// Similar to Tuple objects - used for getting information - sent from client to server side
	/// </summary>
	public class AdditionalDataField
	{
		/// <summary>
		/// The name of the field
		/// </summary>
		public string Name;
		/// <summary>
		/// The value of the field
		/// </summary>
		public string Value;
	}
    internal static class UploadSettings
    {
        #region Default Values
        // // Fix bugs #74809 M.H. 25 May 2011 - set to 4MB max file size limit
        public const int MAX_FILESIZE_LIMIT = 4194304;// 4 MBYTES
        public const string FILE_UPLOAD_PATH = "~/Uploads";
        public const int BUFFER_SIZE = 16384;
        public const string ALLOWED_MIME_TYPE = "*";
        public const string ALLOWED_MIME_TYPE_SEPARATOR = "|";
        public const string FILE_REQUEST_PATH = "ig_fua34sf345sdf13sdf3454erdsf2345asd3425df5235d54df345.aspx";        
        public const string RESPONSE_CONTENT_TYPE = "application/json";
        public const FileSaveType FILE_SAVE_TYPE = FileSaveType.FileStream;
        #endregion

        #region Public Properties
        public static string GetUploadPath 
        {
            get 
            {
                string sRes;
                
                if (ConfigurationManager.AppSettings["FileUploadPath"] != null) {
                    sRes = ConfigurationManager.AppSettings["FileUploadPath"];
                }
                else {
                    sRes = FILE_UPLOAD_PATH;
                }
                return sRes;
            }
        }

        public static string CustomDictionaryProvider
        {
            get
            {
                string result = string.Empty;

                if (ConfigurationManager.AppSettings["CustomDictionaryProvider"] != null)
                {
                    result = ConfigurationManager.AppSettings["CustomDictionaryProvider"];
                }

                return result;
            }
        }

        public static FileSaveType FileSaveTypeStream
        {
            get
            {
                FileSaveType saveType = FILE_SAVE_TYPE;
                string strSaveType;

                if (ConfigurationManager.AppSettings["FileSaveType"] != null)
                {
                    strSaveType = ConfigurationManager.AppSettings["FileSaveType"].ToLower();
                    if (strSaveType == "memorystream") 
                    {
                        saveType = FileSaveType.MemoryStream;
                    }
                    else if (strSaveType == "filestream")
                    {
                        saveType = FileSaveType.FileStream;
                    }
                }

                return saveType;
            }
        }

        public static int GetMaxFileSizeLimit {
            get {
                int maxFileSizeLimit = MAX_FILESIZE_LIMIT;

                if (ConfigurationManager.AppSettings["maxFileSizeLimit"] != null)
                {
                    if (!int.TryParse(ConfigurationManager.AppSettings["maxFileSizeLimit"], out maxFileSizeLimit))
                    {
                        maxFileSizeLimit = MAX_FILESIZE_LIMIT;
                    }

                    //maxFileSizeLimit = int.Parse(ConfigurationManager.AppSettings["maxFileSizeLimit"]);
                }                
                return maxFileSizeLimit;
            }
        }

        public static int GetBufferSize {
            get {
                int bufferSize = BUFFER_SIZE;

                if (ConfigurationManager.AppSettings["bufferSize"] != null)
                {
                    if(!int.TryParse(ConfigurationManager.AppSettings["bufferSize"], out bufferSize))
                    {
                        bufferSize = BUFFER_SIZE;
                    }
                }                
                return bufferSize;
            }
        }

        public static string AllowedMimeTypes
        {
            get {
                string allowedMIME = ALLOWED_MIME_TYPE;

                if (ConfigurationManager.AppSettings["allowedMIMEType"] != null)
                {
                    allowedMIME = ConfigurationManager.AppSettings["allowedMIMEType"];
                }
                
                return allowedMIME;
            }
        }

        #endregion

        #region Structs
        /// <summary>
        /// Commands processed by HTTPHandler
        /// </summary>
        public struct Commands
        {
            public const string Status = "status";
            public const string Cancel = "cancel";
            public const string FileSize = "fileSize";
        }
        #endregion
    }
}
