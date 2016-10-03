using System;

namespace igFileUploader_prototype
{
    /// <summary>
    /// Possible File Modes when file is Uploaded - e.g. Not Started, Started, Finished, etc.
    /// </summary>
    public enum FileUploadStatus
    {
        /// <summary>
        /// File is not started
        /// </summary>
        NotStarted = 0,

        /// <summary>
        /// File uploading is started
        /// </summary>
        Started = 1,

        /// <summary>
        /// File upload is finished
        /// </summary>
        Finished = 2,

        /// <summary>
        /// File not found - this status is used when it is not found such key in the dictionary
        /// </summary>
        NoSuchFile = 3,

        /// <summary>
        /// Cancel file uploading by client command
        /// </summary>
        CancelledByClientCommand = 4,

        /// <summary>
        /// Size of the file exceeded
        /// </summary>
        FileSizeExceeded = 5,

        /// <summary>
        /// Error while file is uploading
        /// </summary>
        ErrorUploading = 6,

        /// <summary>
        /// File upload is cancelled from server-side event handler
        /// </summary>
        CancelledByEvent = 7,

        /// <summary>
        /// File uploading is cancelled by dropping client connection
        /// </summary>
        CancelledByClientConnection = 8,
    };

    /// <summary>
    /// FileError thrown while uploading - e.g. MIME type validation, inner exceptions, etc. 
    /// </summary>
    public enum FileError
    {
        /// <summary>
        /// No error
        /// </summary>
        None = -1,

        /// <summary>
        /// File error occurs when getting file name from the request
        /// </summary>
        EstablishingFileName = 0,

        /// <summary>
        /// MIME type validation failed
        /// </summary>
        MIMETypeValidation = 1,

        /// <summary>
        /// File size exceeded
        /// </summary>
        FileSizeExceeded = 2,

        /// <summary>
        /// Temporary folder where file should be uploaded could not be found
        /// </summary>
        InternalErrorUploadFolderNotFound = 3,

        /// <summary>
        /// Error while parsing request header
        /// </summary>
        InternalErrorHeaderParsing = 4,

        /// <summary>
        /// File does not exist with the specified key in the request
        /// </summary>
        KeyFileNotFound = 5,

        /// <summary>
        /// Error occurs when file saving fails
        /// </summary>
        InternalExceptionFileSaving = 6,

        /// <summary>
        /// Error occurs when trying to write file content
        /// </summary>
        InternalExceptionFileWriting = 7,

        /// <summary>
        /// Error occurred when trying to write file content for the first time
        /// </summary>
        InternalExceptionFileStarting = 8,

        /// <summary>
        /// Error occurred when trying to delete file
        /// </summary>
        InternalExceptionFileDeleting = 9
    };
}
