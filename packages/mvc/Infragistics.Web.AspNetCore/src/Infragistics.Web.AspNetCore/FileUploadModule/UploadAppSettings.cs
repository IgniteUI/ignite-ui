namespace Infragistics.Web.Mvc
{
    public class UploadAppSettings
    {
        public string FileUploadPath { get; set; }
        public string maxFileSizeLimit { get; set; }
        public string bufferSize { get; set; }

        public string CustomDictionaryProvider { get; set; }
        public string FileSaveType { get; set; }
        public string allowedMIMEType { get; set; }
    }
}