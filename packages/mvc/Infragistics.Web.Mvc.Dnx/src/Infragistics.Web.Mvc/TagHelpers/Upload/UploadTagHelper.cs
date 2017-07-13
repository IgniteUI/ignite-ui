using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Upload
{
    [HtmlTargetElement(Constants.UploadTagHelper.ElementName)]
    [RestrictChildren(Constants.UploadExtensionIconsTagHelper.ElementName)]
    public class UploadTagHelper : UploadModel
    {
        public UploadTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _fileSelecting;

        /// <summary>
        /// Defines the name of the file upload selecting event. Fired when browse button is pressed. 
        /// Return false in order to cancel selecting file.
        /// Function takes argument evt.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.FileSelectingEventAttributeName)]
        public string FileSelecting
        {
            get
            {
                return _fileSelecting;
            }
            set
            {
                _fileSelecting = value;
                ClientEvents.Add(UploadClientEvents.FileSelecting, _fileSelecting);
            }
        }

        private string _fileSelected;

        /// <summary>
        /// Defines the name of the file upload selected event. Fired when file is selected from browse dialog. 
        /// Return false in order to cancel uploading file.
        /// Function takes arguments evt and ui.
        /// Use ui.fileId to get unique identifier of the file.
        /// Use ui.filePath to get the name of the uploaded file.
        /// Use ui.owner in order to access the igUpload widget object.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.FileSelectedEventAttributeName)]
        public string FileSelected
        {
            get { return _fileSelected; }
            set
            {
                _fileSelected = value;
                ClientEvents.Add(UploadClientEvents.FileSelected, _fileSelected);
            }
        }

        private string _fileUploading;

        /// <summary>
        /// Defines the name of the file uploading event. Fired every time when fileuploader get status for the upload. 
        /// Return false in order to cancel uploading file.
        /// Function takes arguments evt and ui.
        /// Use ui.fileId to get unique identifier of the file.
        /// Use ui.filePath to get the name of the uploaded file.
        /// Use ui.totalSize to get the file size of the uploaded file.
        /// Use ui.uploadedBytes to get uploaded bytes.
        /// Use ui.fileStatus to get current file status.
        /// Use ui.owner in order to access the igUpload widget object.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.FileUploadingEventAttributeName)]
        public string FileUploading
        {
            get { return _fileUploading; }
            set
            {
                _fileUploading = value;
                ClientEvents.Add(UploadClientEvents.FileUploading, _fileUploading);
            }
        }

        private string _fileUploaded;

        /// <summary>
        /// Defines the name of the uploaded event. Fired when the file is uploaded. 
        /// Function takes arguments evt and ui.
        /// Use ui.fileId to get unique identifier of the file.
        /// Use ui.filePath to get the name of the uploaded file.
        /// Use ui.totalSize to get the file size of the uploaded file.
        /// Use ui.owner in order to access the igUpload widget object.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.FileUploadedEventAttributeName)]
        public string FileUploaded
        {
            get { return _fileUploaded; }
            set
            {
                _fileUploaded = value;
                ClientEvents.Add(UploadClientEvents.FileUploaded, _fileUploaded);
            }
        }

        private string _fileUploadAborted;

        /// <summary>
        /// Defines the name of the file upload cancel event. Fired when the server responses that the file is canceled.
        /// Function takes arguments evt and ui.
        /// Use ui.fileId to get unique identifier of the file.
        /// Use ui.filePath to get the name of the uploaded file.
        /// Use ui.totalSize to get the file size of the uploaded file.
        /// Use ui.uploadedBytes to get uploaded bytes.
        /// Use ui.fileStatus to get current file status.
        /// Use ui.owner in order to access the igUpload widget object.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.FileUploadAbortedEventAttributeName)]
        public string FileUploadAborted
        {
            get { return _fileUploadAborted; }
            set
            {
                _fileUploadAborted = value;
                ClientEvents.Add(UploadClientEvents.FileUploadAborted, _fileUploadAborted);
            }
        }

        private string _cancelAllClicked;

        /// <summary>
        /// Defines the name of the cancel all button event click. Fired when cancel all button in summary is clicked. Fired only in multiple upload mode. 
        /// Function takes argument evt and ui.
        /// Use ui.owner in order to access the igUpload widget object.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.CancelAllClickedEventAttributeName)]
        public string CancelAllClicked
        {
            get { return _cancelAllClicked; }
            set
            {
                _cancelAllClicked = value;
                ClientEvents.Add(UploadClientEvents.CancelAllClicked, _cancelAllClicked);
            }
        }

        private string _onError;

        /// <summary>
        /// Defines the name of the file upload error event. Fired when error is occurred. 
        /// Function takes arguments evt and ui.
        /// Use ui.errorCode to get current errorCode.
        /// Use ui.errorMessage to get detailed error description.
        /// Use ui.errorType to get error Type - it could be clientside or serverside.
        /// Use ui.serverMessage to get specific server message returned by server - if errorType is serverside.
        /// Use ui.owner in order to access the igUpload widget object.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.OnErrorEventAttributeName)]
        public string OnError
        {
            get { return _onError; }
            set
            {
                _onError = value;
                ClientEvents.Add(UploadClientEvents.OnError, _onError);
            }
        }

        private string _fileExtensionsValidating;

        /// <summary>
        /// It is fired when validating file extensions.
        /// Function takes arguments evt and ui.
        /// Use ui.fileName to get the full file name.
        /// Use ui.fileExtension to get file extension. 
        /// Use ui.owner in order to access the igUpload widget object.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.FileExtensionsValidatingEventAttributeName)]
        public string FileExtensionsValidating
        {
            get
            {
                return _fileExtensionsValidating;
            }
            set
            {
                _fileExtensionsValidating = value;
                ClientEvents.Add(UploadClientEvents.FileExtensionsValidating, _fileExtensionsValidating);
            }
        }

        private string _onXHRLoad;

        /// <summary>
        /// It is fired when event onload(of XmlHttpRequest) is fired. This event will be fired only if the browser supports HTML5 file API.
        /// Function takes arguments evt and ui.
        /// Use ui.fileId to get unique identifier of the file.
        /// Use ui.xhr to get reference to the original XMLHttpRequest object.
        /// Use ui.fileInfo to get reference to the fileInfo object - containing information for fileName, fileSize, serverMessage(if returned from the server-side), etc.
        /// Use ui.owner in order to access the igUpload widget object.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.OnXHRLoadEventAttributeName)]
        public string OnXHRLoad
        {
            get { return _onXHRLoad; }
            set
            {
                _onXHRLoad = value;
                ClientEvents.Add(UploadClientEvents.OnXHRLoad, _onXHRLoad);
            }
        }

        private string _onFormDataSubmit;

        /// <summary>
        /// It is fired before submitting to the server the uploading file(and its additional data if any). It could be used to append additional data fields to the FormData object(if the browser supports HTML5 file API - like newest Chrome, Firefox, IE11+). If the browser does not support HTML5 file API(IE10 and older) it could be added these data fields(as hidden input fields) to the form. Use the public API function addDataFields.
        /// Function takes arguments evt and ui.
        /// Use ui.fileId to get unique identifier of the file.
        /// Use ui.fileInfo to get reference to the fileInfo object - containing information for the fileName, fileSize, serverMessage, etc.
        /// Use ui.xhr to get reference to the original XMLHttpRequest object(if the browser supports HTML 5 file API - if not it is undefined).
        /// Use ui.formData to get reference to FormData object(if the browser supports HTML5 file API) OR reference to jQuery representation of FORM.
        /// Use ui.owner in order to access the igUpload widget object.
        /// </summary>
        [HtmlAttributeName(Constants.UploadTagHelper.OnFormDataSubmitEventAttributeName)]
        public string OnFormDataSubmit
        {
            get { return _onFormDataSubmit; }
            set
            {
                _onFormDataSubmit = value;
                ClientEvents.Add(UploadClientEvents.OnFormDataSubmit, _onFormDataSubmit);
            }
        }

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            this.ContextualizeViewContext();

            context.Items.Add<UploadTagHelper>(this);
            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new UploadRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
