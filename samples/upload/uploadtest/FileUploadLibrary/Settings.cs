using System;

namespace igFileUploader_prototype
{
    internal static class Settings
    {
        #region Default Values
        public const int MAX_FILESIZE_LIMIT = 1024;//BYTES
        public const string FILE_UPLOAD_PATH = "~/Uploads";
        public const int BUFFER_SIZE = 16384;
        public const string ALLOWED_MIME_TYPE = "*";
        public const string ALLOWED_MIME_TYPE_SEPARATOR = "|";
        public const string FILE_REQUEST_PATH = "ig_fua34sf345sdf13sdf3454erdsf2345asd3425df5235d54df345";        
        #endregion

        #region Public Properties
        public static string GetFileUploadPath 
        {
            get 
            {
                string sRes;
                if (System.Web.Configuration.WebConfigurationManager.AppSettings["fileUploadPath"] != null) {
                    sRes = System.Web.Configuration.WebConfigurationManager.AppSettings["fileUploadPath"];
                }
                else {
                    sRes = FILE_UPLOAD_PATH;
                }
                return sRes;
            }
        }

        public static int GetMaxFileSizeLimit {
            get {
                int maxFileSizeLimit = MAX_FILESIZE_LIMIT;

                if (System.Web.Configuration.WebConfigurationManager.AppSettings["maxFileSizeLimit"] != null)
                {
                    if (!int.TryParse(System.Web.Configuration.WebConfigurationManager.AppSettings["maxFileSizeLimit"], out maxFileSizeLimit))
                    {
                        maxFileSizeLimit = MAX_FILESIZE_LIMIT;
                    }

                    //maxFileSizeLimit = int.Parse(System.Web.Configuration.WebConfigurationManager.AppSettings["maxFileSizeLimit"]);
                }                
                return maxFileSizeLimit;
            }
        }

        public static int GetBufferSize {
            get {
                int bufferSize = BUFFER_SIZE;

                if (System.Web.Configuration.WebConfigurationManager.AppSettings["bufferSize"] != null)
                {
                    if(!int.TryParse(System.Web.Configuration.WebConfigurationManager.AppSettings["bufferSize"], out bufferSize))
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

                if (System.Web.Configuration.WebConfigurationManager.AppSettings["allowedMIMEType"] != null)
                {
                    allowedMIME = System.Web.Configuration.WebConfigurationManager.AppSettings["allowedMIMEType"];
                }
                
                return allowedMIME;
            }
        }

        #endregion

        /// <summary>
        /// Commands processed by HTTPHandler
        /// </summary>
        public struct Commands
        {
            public const string Status = "status";
            public const string Cancel = "cancel";
            public const string FileSize = "fileSize";
        }
    }
}
