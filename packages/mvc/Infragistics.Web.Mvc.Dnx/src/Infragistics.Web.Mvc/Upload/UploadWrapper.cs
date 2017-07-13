using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="UploadModel"/> model.
	/// </summary>
	public class UploadWrapper
	{
		#region Members
		private IHtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public UploadModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public UploadWrapper(IHtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new UploadModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="UploadModel.ID"/>
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public UploadWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public UploadWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public UploadWrapper Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.Height"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public UploadWrapper Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.AutoStartUpload"/>
		/// </summary>
		/// <param name="autoStartUpload"></param>
		/// <returns></returns>
		public UploadWrapper AutoStartUpload(bool? autoStartUpload)
		{
			this.Model.AutoStartUpload = autoStartUpload;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelUploadButton"/>
		/// </summary>
		/// <param name="labelUploadButton"></param>
		/// <returns></returns>
		public UploadWrapper LabelUploadButton(string labelUploadButton)
		{
			this.Model.LabelUploadButton = labelUploadButton;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelAddButton"/>
		/// </summary>
		/// <param name="labelAddButton"></param>
		/// <returns></returns>
		public UploadWrapper LabelAddButton(string labelAddButton)
		{
			this.Model.LabelAddButton = labelAddButton;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelClearAllButton"/>
		/// </summary>
		/// <param name="labelClearAllButton"></param>
		/// <returns></returns>
		public UploadWrapper LabelClearAllButton(string labelClearAllButton)
		{
			this.Model.LabelClearAllButton = labelClearAllButton;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelSummaryTemplate"/>
		/// </summary>
		/// <param name="labelSummaryTemplate"></param>
		/// <returns></returns>
		public UploadWrapper LabelSummaryTemplate(string labelSummaryTemplate)
		{
			this.Model.LabelSummaryTemplate = labelSummaryTemplate;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelSummaryProgressBarTemplate"/>
		/// </summary>
		/// <param name="labelSummaryProgressBarTemplate"></param>
		/// <returns></returns>
		public UploadWrapper LabelSummaryProgressBarTemplate(string labelSummaryProgressBarTemplate)
		{
			this.Model.LabelSummaryProgressBarTemplate = labelSummaryProgressBarTemplate;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelShowDetails"/>
		/// </summary>
		/// <param name="labelShowDetails"></param>
		/// <returns></returns>
		public UploadWrapper LabelShowDetails(string labelShowDetails)
		{
			this.Model.LabelShowDetails = labelShowDetails;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelHideDetails"/>
		/// </summary>
		/// <param name="labelHideDetails"></param>
		/// <returns></returns>
		public UploadWrapper LabelHideDetails(string labelHideDetails)
		{
			this.Model.LabelHideDetails = labelHideDetails;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelSummaryProgressButtonCancel"/>
		/// </summary>
		/// <param name="labelSummaryProgressButtonCancel"></param>
		/// <returns></returns>
		public UploadWrapper LabelSummaryProgressButtonCancel(string labelSummaryProgressButtonCancel)
		{
			this.Model.LabelSummaryProgressButtonCancel = labelSummaryProgressButtonCancel;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelSummaryProgressButtonContinue"/>
		/// </summary>
		/// <param name="labelSummaryProgressButtonContinue"></param>
		/// <returns></returns>
		public UploadWrapper LabelSummaryProgressButtonContinue(string labelSummaryProgressButtonContinue)
		{
			this.Model.LabelSummaryProgressButtonContinue = labelSummaryProgressButtonContinue;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelSummaryProgressButtonDone"/>
		/// </summary>
		/// <param name="labelSummaryProgressButtonDone"></param>
		/// <returns></returns>
		public UploadWrapper LabelSummaryProgressButtonDone(string labelSummaryProgressButtonDone)
		{
			this.Model.LabelSummaryProgressButtonDone = labelSummaryProgressButtonDone;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.LabelProgressBarFileNameContinue"/>
		/// </summary>
		/// <param name="labelProgressBarFileNameContinue"></param>
		/// <returns></returns>
		public UploadWrapper LabelProgressBarFileNameContinue(string labelProgressBarFileNameContinue)
		{
			this.Model.LabelProgressBarFileNameContinue = labelProgressBarFileNameContinue;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ErrorMessageMaxFileSizeExceeded"/>
		/// </summary>
		/// <param name="errorMessageMaxFileSizeExceeded"></param>
		/// <returns></returns>
		public UploadWrapper ErrorMessageMaxFileSizeExceeded(string errorMessageMaxFileSizeExceeded)
		{
			this.Model.ErrorMessageMaxFileSizeExceeded = errorMessageMaxFileSizeExceeded;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ErrorMessageGetFileStatus"/>
		/// </summary>
		/// <param name="errorMessageGetFileStatus"></param>
		/// <returns></returns>
		public UploadWrapper ErrorMessageGetFileStatus(string errorMessageGetFileStatus)
		{
			this.Model.ErrorMessageGetFileStatus = errorMessageGetFileStatus;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ErrorMessageCancelUpload"/>
		/// </summary>
		/// <param name="errorMessageCancelUpload"></param>
		/// <returns></returns>
		public UploadWrapper ErrorMessageCancelUpload(string errorMessageCancelUpload)
		{
			this.Model.ErrorMessageCancelUpload = errorMessageCancelUpload;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ErrorMessageNoSuchFile"/>
		/// </summary>
		/// <param name="errorMessageNoSuchFile"></param>
		/// <returns></returns>
		public UploadWrapper ErrorMessageNoSuchFile(string errorMessageNoSuchFile)
		{
			this.Model.ErrorMessageNoSuchFile = errorMessageNoSuchFile;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ErrorMessageOther"/>
		/// </summary>
		/// <param name="errorMessageOther"></param>
		/// <returns></returns>
		public UploadWrapper ErrorMessageOther(string errorMessageOther)
		{
			this.Model.ErrorMessageOther = errorMessageOther;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ErrorMessageValidatingFileExtension"/>
		/// </summary>
		/// <param name="errorMessageValidatingFileExtension"></param>
		/// <returns></returns>
		public UploadWrapper ErrorMessageValidatingFileExtension(string errorMessageValidatingFileExtension)
		{
			this.Model.ErrorMessageValidatingFileExtension = errorMessageValidatingFileExtension;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ErrorMessageAJAXRequestFileSize"/>
		/// </summary>
		/// <param name="errorMessageAJAXRequestFileSize"></param>
		/// <returns></returns>
		public UploadWrapper ErrorMessageAJAXRequestFileSize(string errorMessageAJAXRequestFileSize)
		{
			this.Model.ErrorMessageAJAXRequestFileSize = errorMessageAJAXRequestFileSize;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ErrorMessageMaxUploadedFiles"/>
		/// </summary>
		/// <param name="errorMessageMaxUploadedFiles"></param>
		/// <returns></returns>
		public UploadWrapper ErrorMessageMaxUploadedFiles(string errorMessageMaxUploadedFiles)
		{
			this.Model.ErrorMessageMaxUploadedFiles = errorMessageMaxUploadedFiles;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ErrorMessageMaxSimultaneousFiles"/>
		/// </summary>
		/// <param name="errorMessageMaxSimultaneousFiles"></param>
		/// <returns></returns>
		public UploadWrapper ErrorMessageMaxSimultaneousFiles(string errorMessageMaxSimultaneousFiles)
		{
			this.Model.ErrorMessageMaxSimultaneousFiles = errorMessageMaxSimultaneousFiles;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.UploadUrl"/>
		/// </summary>
		/// <param name="uploadUrl"></param>
		/// <returns></returns>
		public UploadWrapper UploadUrl(string uploadUrl)
		{
			this.Model.UploadUrl = uploadUrl;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ProgressUrl"/>
		/// </summary>
		/// <param name="progressUrl"></param>
		/// <returns></returns>
		public UploadWrapper ProgressUrl(string progressUrl)
		{
			this.Model.ProgressUrl = progressUrl;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.AllowedExtensions"/>
		/// </summary>
		/// <param name="allowedExtensions"></param>
		/// <returns></returns>
		public UploadWrapper AllowedExtensions(List<string> allowedExtensions)
		{
			this.Model.AllowedExtensions = allowedExtensions;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ShowFileExtensionIcon"/>
		/// </summary>
		/// <param name="showFileExtensionIcon"></param>
		/// <returns></returns>
		public UploadWrapper ShowFileExtensionIcon(bool? showFileExtensionIcon)
		{
			this.Model.ShowFileExtensionIcon = showFileExtensionIcon;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.FileExtensionIcons"/>
		/// </summary>
		/// <param name="builderAction"></param>
		/// <returns></returns>
		public UploadWrapper FileExtensionIcons(Action<UploadExtensionIconBuilder> builderAction)
		{
			this.Model.FileExtensionIcons.Clear();
			UploadExtensionIconBuilder builder = new UploadExtensionIconBuilder(this.Model.FileExtensionIcons);
			builderAction(builder);
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.Mode"/>
		/// </summary>
		/// <param name="mode"></param>
		/// <returns></returns>
		public UploadWrapper Mode(UploadMode? mode)
		{
			this.Model.Mode = mode;
			return this;
		}

        /// <summary>
        /// Get or set a bool setting that allows user to select(for upload) more than 1 file from the browse dialog at once. HTML 5+ - it is supported by Chrome, MOzilla FF, Safar, Opera latest versions and IE10+
        /// </summary>
        /// <param name="multipleFiles"></param>
        /// <returns></returns>
        public UploadWrapper MultipleFiles(bool? multipleFiles)
        {
            this.Model.MultipleFiles = multipleFiles;
            return this;
        }
		/// <summary>
		/// <see cref="UploadModel.MaxUploadedFiles"/>
		/// </summary>
		/// <param name="maxUploadedFiles"></param>
		/// <returns></returns>
		public UploadWrapper MaxUploadedFiles(int? maxUploadedFiles)
		{
			this.Model.MaxUploadedFiles = maxUploadedFiles;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.MaxSimultaneousFilesUploads"/>
		/// </summary>
		/// <param name="maxSimultaneousFilesUploads"></param>
		/// <returns></returns>
		public UploadWrapper MaxSimultaneousFilesUploads(int? maxSimultaneousFilesUploads)
		{
			this.Model.MaxSimultaneousFilesUploads = maxSimultaneousFilesUploads;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.FileSizeMetric"/>
		/// </summary>
		/// <param name="fileSizeMetric"></param>
		/// <returns></returns>
		public UploadWrapper FileSizeMetric(UploadSizeMetric? fileSizeMetric)
		{
			this.Model.FileSizeMetric = fileSizeMetric;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.ControlId"/>
		/// </summary>
		/// <param name="controlId"></param>
		/// <returns></returns>
		public UploadWrapper ControlId(string controlId)
		{
			this.Model.ControlId = controlId;
			return this;
		}

		/// <summary>
		/// <see cref="UploadModel.FileSizeDecimalDisplay"/>
		/// </summary>
		/// <param name="fileSizeDecimalDisplay"></param>
		/// <returns></returns>
		public UploadWrapper FileSizeDecimalDisplay(int? fileSizeDecimalDisplay)
		{
			this.Model.FileSizeDecimalDisplay = fileSizeDecimalDisplay;
			return this;
		}
		/// <summary>
		/// Gets or sets the maximum size(in bytes) allowed for the file to be uploaded. If it is set to null or -1 there is no limitation otherwise if the size(of the selected file) exceeds this value it is not allowed to be uploaded. This option is used for validation only on client side and only if the browser supports HTML5 file API and share information about the file size
		/// </summary>
		/// <param name="maxFileSize">Maximum size of the file.</param>
		/// <returns></returns>
		public UploadWrapper MaxFileSize(int? maxFileSize)
		{
			this.Model.MaxFileSize = maxFileSize;
			return this;
		}
        /// <summary>
        /// Sets the Upload model <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents"></param>
        /// <returns></returns>
        public UploadWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            this.Model.ClientEvents = clientEvents;
            return this;
        }
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName"></param>
        /// <param name="eventHandler"></param>
        /// <returns></returns>
        public UploadWrapper AddClientEvent(string eventName, string eventHandler)
        {
            this.Model.AddClientEvent(eventName, eventHandler);
            return this;
        }
		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the upload widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>A HTML div with a script tag bellow it that adds the upload widget to the div.</returns>
		public HtmlString Render()
		{
			return new HtmlString(new UploadRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}