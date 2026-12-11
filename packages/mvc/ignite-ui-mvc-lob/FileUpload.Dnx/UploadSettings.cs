#if JQUERY
namespace Infragistics.Web.UI.EditorControls
using Microsoft.Extensions.Options;

#else
using System.IO;
using Microsoft.Extensions.Options;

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
                if (AppSettings.Value.FileUploadPath != null)
                {
                    sRes = AppSettings.Value.FileUploadPath;
                }
                else
                {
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
                if (AppSettings.Value.CustomDictionaryProvider != null) {
                    result = AppSettings.Value.CustomDictionaryProvider;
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

                if (AppSettings.Value.FileSaveType != null)
                {
                    strSaveType = AppSettings.Value.FileSaveType.ToLower();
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

                if (AppSettings.Value.maxFileSizeLimit != null)
                {
                    if (!int.TryParse(AppSettings.Value.maxFileSizeLimit, out maxFileSizeLimit))
                    {
                        maxFileSizeLimit = MAX_FILESIZE_LIMIT;
                    }

                    maxFileSizeLimit = int.Parse(AppSettings.Value.maxFileSizeLimit);
                }
                return maxFileSizeLimit;
            }
        }

        public static int GetBufferSize {
            get {
                int bufferSize = BUFFER_SIZE;
                if (AppSettings.Value.bufferSize != null)
                {
                    if (!int.TryParse(AppSettings.Value.bufferSize, out bufferSize))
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

                if (AppSettings.Value.allowedMIMEType != null)
                {
                    allowedMIME = AppSettings.Value.allowedMIMEType;
                }

                return allowedMIME;
            }
        }

        public static IOptions<UploadAppSettings> AppSettings { get; internal set; }

        /// <summary>
        /// The application's content root, against which a relative upload folder is resolved (set per request by the
        /// upload middleware, like <see cref="AppSettings"/>).
        /// </summary>
        public static string ContentRootPath { get; internal set; }

        /// <summary>
        /// The folder of <see cref="GetUploadPath"/> as a full path. An absolute path stays as it is; a relative one, with
        /// or without "~/" (the default is "~/Uploads", as in ASP.NET MVC), is resolved against the content root, not
        /// against the current directory of the process.
        /// </summary>
        public static string GetUploadFolder()
        {
            string path = GetUploadPath;
            if (Path.IsPathFullyQualified(path))
            {
                return path;
            }
            string relative = path.StartsWith("~") ? path.Substring(1) : path;
            relative = relative.TrimStart('/', '\\');
            string root = string.IsNullOrEmpty(ContentRootPath) ? Directory.GetCurrentDirectory() : ContentRootPath;
            return Path.GetFullPath(Path.Combine(root, relative));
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
