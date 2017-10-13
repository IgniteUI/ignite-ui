using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the Upload widget.
    /// </summary>
    public class UploadModel : LocalizationBaseModel
    {
        #region Constructor
        protected UploadModel(IHtmlHelper htmlHelper)
            : base(htmlHelper)
        {

        }

        public UploadModel()
        {
        }
        #endregion // Constructor

        #region Public Properties
        /// <summary>
        /// Sets the ID of the div on which the Upload widget will be created.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets custom attributes of the div on which the Upload widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Set the width of the main container of the upload. 
        /// The main container contains all buttons, progressbar, etc.
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Sets the height of the main container of the upload. 
        /// The main container contains all buttons, progressbar, etc.
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }

        /// <summary>
        /// Sets whether the file start upload automatically when it is selected. 
        /// Default is false.
        /// </summary>
        public bool? AutoStartUpload
        {
            get { return GetBool("autostartupload"); }
            set { SetBool("autostartupload", value); }
        }

        /// <summary>
        /// Sets the label for the first shown browse button. 
        /// When file is selected for the first time this button is hidden.
        /// </summary>
        public string LabelUploadButton
        {
            get { return GetString("labelUploadButton"); }
            set { SetString("labelUploadButton", value); }
        }

        /// <summary>
        /// Sets the label for the browse button in the main container.
        /// </summary>
        public string LabelAddButton
        {
            get { return GetString("labelAddButton"); }
            set { SetString("labelAddButton", value); }
        }

        /// <summary>
        /// Sets the label for summary Clear all button. It will be shown only in muliple upload mode.
        /// </summary>
        public string LabelClearAllButton
        {
            get { return GetString("labelClearAllButton"); }
            set { SetString("labelClearAllButton", value); }
        }

        /// <summary>
        /// Sets the template for showing summary template. 
        /// $0 is count of uploaded files. $1 is total count of file to be uploaded. 
        /// </summary>
        public string LabelSummaryTemplate
        {
            get { return GetString("labelSummaryTemplate"); }
            set { SetString("labelSummaryTemplate", value); }
        }

        /// <summary>
        /// Sets the template for showing uploading information in summary progress bar. 
        /// It will be shown only in multiple upload mode. $0 uploaded filesize. $1 - total file size.
        /// </summary>
        public string LabelSummaryProgressBarTemplate
        {
            get { return GetString("labelSummaryProgressBarTemplate"); }
            set { SetString("labelSummaryProgressBarTemplate", value); }
        }

        /// <summary>
        /// Sets the label for show/hide details button when main container is hidden.
        /// </summary>
        public string LabelShowDetails
        {
            get { return GetString("labelShowDetails"); }
            set { SetString("labelShowDetails", value); }
        }

        /// <summary>
        /// Sets the label for show/hide details button when main container is shown.
        /// </summary>
        public string LabelHideDetails
        {
            get { return GetString("labelHideDetails"); }
            set { SetString("labelHideDetails", value); }
        }

        /// <summary>
        /// Sets the label for cancelling all files. Shown only in multiple upload mode.
        /// </summary>
        public string LabelSummaryProgressButtonCancel
        {
            get { return GetString("labelSummaryProgressButtonCancel"); }
            set { SetString("labelSummaryProgressButtonCancel", value); }
        }

        /// <summary>
        /// Sets the label for start upload batch files. Shown only in multiple upload mode and autostartupload is false.
        /// </summary>
        public string LabelSummaryProgressButtonContinue
        {
            get { return GetString("labelSummaryProgressButtonContinue"); }
            set { SetString("labelSummaryProgressButtonContinue", value); }
        }

        /// <summary>
        /// Sets the label when upload is finished. Shown only in multiple upload mode.
        /// </summary>
        public string LabelSummaryProgressButtonDone
        {
            get { return GetString("labelSummaryProgressButtonDone"); }
            set { SetString("labelSummaryProgressButtonDone", value); }
        }

        /// <summary>
        /// Sets the filename that will be shown when the name is must be shorten
        /// </summary>
        public string LabelProgressBarFileNameContinue
        {
            get { return GetString("labelProgressBarFileNameContinue"); }
            set { SetString("labelProgressBarFileNameContinue", value); }
        }

        /// <summary>
        /// Sets the error message shown when the size of the uploaded file exceeds the maximum file size.
        /// </summary>
        public string ErrorMessageMaxFileSizeExceeded
        {
            get { return GetString("errorMessageMaxFileSizeExceeded"); }
            set { SetString("errorMessageMaxFileSizeExceeded", value); }
        }

        /// <summary>
        /// Sets the error message shown when the ajax call that gets the file status throws an error.
        /// </summary>
        public string ErrorMessageGetFileStatus
        {
            get { return GetString("errorMessageGetFileStatus"); }
            set { SetString("errorMessageGetFileStatus", value); }
        }

        /// <summary>
        /// Sets the error message shown when the ajax call that sends the cancel upload command throws an error.
        /// </summary>
        public string ErrorMessageCancelUpload
        {
            get { return GetString("errorMessageCancelUpload"); }
            set { SetString("errorMessageCancelUpload", value); }
        }

        /// <summary>
        /// Sets the error message shown when the file is not found.
        /// </summary>
        public string ErrorMessageNoSuchFile
        {
            get { return GetString("errorMessageNoSuchFile"); }
            set { SetString("errorMessageNoSuchFile", value); }
        }

        /// <summary>
        /// Sets the error message for other errors
        /// </summary>
        public string ErrorMessageOther
        {
            get { return GetString("errorMessageOther"); }
            set { SetString("errorMessageOther", value); }
        }

        /// <summary>
        /// Sets error message when file extension validation failed.
        /// </summary>
        public string ErrorMessageValidatingFileExtension
        {
            get { return GetString("errorMessageValidatingFileExtension"); }
            set { SetString("errorMessageValidatingFileExtension", value); }
        }

        /// <summary>
        /// Sets error message when AJAX Request to get file size throws error.
        /// </summary>
        public string ErrorMessageAJAXRequestFileSize
        {
            get { return GetString("errorMessageAJAXRequestFileSize"); }
            set { SetString("errorMessageAJAXRequestFileSize", value); }
        }

        /// <summary>
        /// Sets error message when maximum allowed files exceeded.
        /// </summary>
        public string ErrorMessageMaxUploadedFiles
        {
            get { return GetString("errorMessageMaxUploadedFiles"); }
            set { SetString("errorMessageMaxUploadedFiles", value); }
        }

        /// <summary>
        /// Sets error message when maximum simultaneous files is less or equeal to 0.
        /// </summary>
        public string ErrorMessageMaxSimultaneousFiles
        {
            get { return GetString("errorMessageMaxSimultaneousFiles"); }
            set { SetString("errorMessageMaxSimultaneousFiles", value); }
        }

        /// <summary>
        /// Sets the URL for uploading.
        /// </summary>
        public string UploadUrl
        {
            get { return GetString("uploadUrl"); }
            set { SetString("uploadUrl", value); }
        }

        /// <summary>
        /// Sets the URL of HTTPHandler to get information about upload, current size and also to get commands.
        /// </summary>
        public string ProgressUrl
        {
            get { return GetString("progressUrl"); }
            set { SetString("progressUrl", value); }
        }

        /// <summary>
        /// Sets the allowed file extensions. 
        /// When this array is empty no such validation is made.
        /// </summary>
        public List<string> AllowedExtensions
        {
            get { return GetIEnumerable<List<string>>("allowedExtensions"); }
            set { SetIEnumerable("allowedExtensions", value); }
        }

        /// <summary>
        /// Sets whether to show File Extension icon.
        /// </summary>
        public bool? ShowFileExtensionIcon
        {
            get { return GetBool("showFileExtensionIcon"); }
            set { SetBool("showFileExtensionIcon", value); }
        }

        /// <summary>
        /// Sets the css classes for icons.
        /// </summary>
        public List<UploadExtensionIcon> FileExtensionIcons
        {
            get { return GetIEnumerable<List<UploadExtensionIcon>>("fileExtensionIcons"); }
            set { SetIEnumerable("fileExtensionIcons", value); }
        }

        /// <summary>
        /// Sets whether the widget is multiple or single upload. 
        /// </summary>
        public UploadMode? Mode
        {
            get { return GetStringEnum<UploadMode>("mode"); }
            set { SetStringEnum<UploadMode>("mode", value); }
        }

        /// <summary>
        /// Get or set a bool setting that allows user to select(for upload) more than 1 file from the browse dialog at once. HTML 5+ - it is supported by Chrome, MOzilla FF, Safar, Opera latest versions and IE10+
        /// </summary>
        public bool? MultipleFiles
        {
            get { return GetBool("multipleFiles"); }
            set { SetBool("multipleFiles", value); }
        }

        /// <summary>
        /// Sets the maximum number of allowed files to upload.
        /// </summary>
        public int? MaxUploadedFiles
        {
            get { return GetInt("maxUploadedFiles"); }
            set { SetInt("maxUploadedFiles", value); }
        }

        /// <summary>
        /// Sets the number of files that could be uploaded at the same time.
        /// </summary>
        public int? MaxSimultaneousFilesUploads
        {
            get { return GetInt("maxSimultaneousFilesUploads"); }
            set { SetInt("maxSimultaneousFilesUploads", value); }
        }

        /// <summary>
        /// Sets the unit to be used for the file size metric. 
        /// </summary>
        public UploadSizeMetric? FileSizeMetric
        {
            get { return GetStringEnum<UploadSizeMetric>("fileSizeMetric"); }
            set { SetStringEnum<UploadSizeMetric>("fileSizeMetric", value); }
        }

        /// <summary>
        /// Sets the uniqueId of the control.
        /// </summary>
        public string ControlId
        {
            get { return GetString("controlId"); }
            set { SetString("controlId", value); }
        }

        /// <summary>
        /// Sets the number of digits after the decimal point.
        /// </summary>
        public int? FileSizeDecimalDisplay
        {
            get { return GetInt("fileSizeDecimalDisplay"); }
            set { SetInt("fileSizeDecimalDisplay", value); }
        }

        /// <summary>
        /// Gets or sets the maximum size(in bytes) allowed for the file to be uploaded. If it is set to null or -1 there is no limitation otherwise if the size(of the selected file) exceeds this value it is not allowed to be uploaded. This option is used for validation only on client side and only if the browser supports HTML5 file API and share information about the file size
        /// </summary>
        /// <value>
        /// The maximum size of the file.
        /// </value>
        public int? MaxFileSize
        {
            get { return GetInt("maxFileSize"); }
            set { SetInt("maxFileSize", value); }
        }
        #endregion // Public Properties
    }
}