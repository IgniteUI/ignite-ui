using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class UploadTests
	{
		private const string UPLOAD_ALL_OPTIONS_JSON =
			"{ width: 'widthValue', " +
			"height: 'heightValue', " +
			"autostartupload: false, " +
			"labelUploadButton: 'labelUploadButtonValue', " +
			"labelAddButton: 'labelAddButtonValue', " +
			"labelClearAllButton: 'labelClearAllButtonValue', " +
			"labelSummaryTemplate: 'labelSummaryTemplateValue', " +
			"labelSummaryProgressBarTemplate: 'labelSummaryProgressBarTemplateValue', " +
			"labelShowDetails: 'labelShowDetailsValue', " +
			"labelHideDetails: 'labelHideDetailsValue', " +
			"labelSummaryProgressButtonCancel: 'labelSummaryProgressButtonCancelValue', " +
			"labelSummaryProgressButtonContinue: 'labelSummaryProgressButtonContinueValue', " +
			"labelSummaryProgressButtonDone: 'labelSummaryProgressButtonDoneValue', " +
			"labelProgressBarFileNameContinue: 'labelProgressBarFileNameContinueValue', " +
			"errorMessageMaxFileSizeExceeded: 'errorMessageMaxFileSizeExceededValue', " +
			"errorMessageGetFileStatus: 'errorMessageGetFileStatusValue', " +
			"errorMessageCancelUpload: 'errorMessageCancelUploadValue', " +
			"errorMessageNoSuchFile: 'errorMessageNoSuchFileValue', " +
			"errorMessageOther: 'errorMessageOtherValue', " +
			"errorMessageValidatingFileExtension: 'errorMessageValidatingFileExtension', " +
			"errorMessageAJAXRequestFileSize: 'errorMessageAJAXRequestFileSize', " +
			"errorMessageMaxUploadedFiles: 'errorMessageMaxUploadedFiles', " +
			"errorMessageMaxSimultaneousFiles: 'errorMessageMaxSimultaneousFiles', " +
			"uploadUrl: 'uploadUrlValue', " +
			"progressUrl: 'progressUrlValue', " +
			"allowedExtensions: [ 'a', 'b', 'c' ], " +
			"showFileExtensionIcon: true, " +
			"fileExtensionIcons: [ " +
				"{ " +
					"ext: [ 'a', 'b' ], " +
					"css: 'cssValue1', " +
					"def: true " +
				"}, " +
				"{ " +
					"ext: [ 'c', 'd' ], " +
					"css: 'cssValue2', " +
					"def: false " +
				"}, " +
				"{ " +
					"ext: [ 'e', 'f' ], " +
					"css: 'cssValue3' " +
				"} " +
			"], " +
			"mode: 'multiple', " +
			"maxUploadedFiles: 3, " +
			"maxSimultaneousFilesUploads: 12, " +
			"fileSizeMetric: 'gbytes', " +
			"controlId: 'controlIdValue', " +
			"fileSizeDecimalDisplay: 14 }";

		// {0} - upload ID
		// {1} - upload options object
		private const string UPLOAD_TEMPLATE = "<div id=\"{0}\"></div>\r\n<script type=\"text/javascript\">$(function () {{$('#{0}').igUpload({1});}});</script>";

		// {0} - upload ID
		private readonly string UPLOAD_ALL_OPTIONS_TEMPLATE =
			string.Format(
				UPLOAD_TEMPLATE.Replace("{{", "{{{{").Replace("}}", "}}}}"),
				"{0}",
				UPLOAD_ALL_OPTIONS_JSON.Replace("{", "{{").Replace("}", "}}"));

		private readonly UploadModel UPLOAD_ALL_OPTIONS_MODEL =
			new UploadModel
			{
				Width = "widthValue",
				Height = "heightValue",
				AutoStartUpload = false,
				LabelUploadButton = "labelUploadButtonValue",
				LabelAddButton = "labelAddButtonValue",
				LabelClearAllButton = "labelClearAllButtonValue",
				LabelSummaryTemplate = "labelSummaryTemplateValue",
				LabelSummaryProgressBarTemplate = "labelSummaryProgressBarTemplateValue",
				LabelShowDetails = "labelShowDetailsValue",
				LabelHideDetails = "labelHideDetailsValue",
				LabelSummaryProgressButtonCancel = "labelSummaryProgressButtonCancelValue",
				LabelSummaryProgressButtonContinue = "labelSummaryProgressButtonContinueValue",
				LabelSummaryProgressButtonDone = "labelSummaryProgressButtonDoneValue",
				LabelProgressBarFileNameContinue = "labelProgressBarFileNameContinueValue",
				ErrorMessageMaxFileSizeExceeded = "errorMessageMaxFileSizeExceededValue",
				ErrorMessageGetFileStatus = "errorMessageGetFileStatusValue",
				ErrorMessageCancelUpload = "errorMessageCancelUploadValue",
				ErrorMessageNoSuchFile = "errorMessageNoSuchFileValue",
				ErrorMessageOther = "errorMessageOtherValue",
				ErrorMessageValidatingFileExtension = "errorMessageValidatingFileExtension",
				ErrorMessageAJAXRequestFileSize = "errorMessageAJAXRequestFileSize",
				ErrorMessageMaxUploadedFiles = "errorMessageMaxUploadedFiles",
				ErrorMessageMaxSimultaneousFiles = "errorMessageMaxSimultaneousFiles",
				UploadUrl = "uploadUrlValue",
				ProgressUrl = "progressUrlValue",
				AllowedExtensions = new List<string> { "a", "b", "c" },
				ShowFileExtensionIcon = true,
				FileExtensionIcons = new List<UploadExtensionIcon>
				{
					new UploadExtensionIcon
					{
						Extensions = new List<string> { "a", "b" },
						CSS = "cssValue1",
						Default = true
					},
					new UploadExtensionIcon
					{
						Extensions = new List<string> { "c", "d" },
						CSS = "cssValue2",
						Default = false
					},
					new UploadExtensionIcon
					{
						Extensions = new List<string> { "e", "f" },
						CSS = "cssValue3"
					}
				},
				Mode = UploadMode.Multiple,
				MaxUploadedFiles = 3,
				MaxSimultaneousFilesUploads = 12,
				FileSizeMetric = UploadSizeMetric.GBytes,
				ControlId = "controlIdValue",
				FileSizeDecimalDisplay = 14
			};

		private UploadWrapper SetAllOptions(UploadWrapper wrapper)
		{
			return wrapper
			.Width("widthValue")
			.Height("heightValue")
			.AutoStartUpload(false)
			.LabelUploadButton("labelUploadButtonValue")
			.LabelAddButton("labelAddButtonValue")
			.LabelClearAllButton("labelClearAllButtonValue")
			.LabelSummaryTemplate("labelSummaryTemplateValue")
			.LabelSummaryProgressBarTemplate("labelSummaryProgressBarTemplateValue")
			.LabelShowDetails("labelShowDetailsValue")
			.LabelHideDetails("labelHideDetailsValue")
			.LabelSummaryProgressButtonCancel("labelSummaryProgressButtonCancelValue")
			.LabelSummaryProgressButtonContinue("labelSummaryProgressButtonContinueValue")
			.LabelSummaryProgressButtonDone("labelSummaryProgressButtonDoneValue")
			.LabelProgressBarFileNameContinue("labelProgressBarFileNameContinueValue")
			.ErrorMessageMaxFileSizeExceeded("errorMessageMaxFileSizeExceededValue")
			.ErrorMessageGetFileStatus("errorMessageGetFileStatusValue")
			.ErrorMessageCancelUpload("errorMessageCancelUploadValue")
			.ErrorMessageNoSuchFile("errorMessageNoSuchFileValue")
			.ErrorMessageOther("errorMessageOtherValue")
			.ErrorMessageValidatingFileExtension("errorMessageValidatingFileExtension")
			.ErrorMessageAJAXRequestFileSize("errorMessageAJAXRequestFileSize")
			.ErrorMessageMaxUploadedFiles("errorMessageMaxUploadedFiles")
			.ErrorMessageMaxSimultaneousFiles("errorMessageMaxSimultaneousFiles")
			.UploadUrl("uploadUrlValue")
			.ProgressUrl("progressUrlValue")
			.AllowedExtensions(new List<string> { "a", "b", "c" })
			.ShowFileExtensionIcon(true)
			.FileExtensionIcons(b =>
				{
					b.AddExtensionIcon()
						.Extensions(new List<string> { "a", "b" })
						.CSS("cssValue1")
						.Default(true);
					b.AddExtensionIcon()
						.Extensions(new List<string> { "c", "d" })
						.CSS("cssValue2")
						.Default(false);
					b.AddExtensionIcon()
						.Extensions(new List<string> { "e", "f" })
						.CSS("cssValue3");
				})
			.Mode(UploadMode.Multiple)
			.MaxUploadedFiles(3)
			.MaxSimultaneousFilesUploads(12)
			.FileSizeMetric(UploadSizeMetric.GBytes)
			.ControlId("controlIdValue")
			.FileSizeDecimalDisplay(14);
		}

		[TestMethod()]
		public void UploadNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Upload(null, new UploadModel()));
		}

		[TestMethod()]
		public void UploadEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().Upload("", new UploadModel()));
		}

		[TestMethod()]
		public void UploadNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Upload("fu1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Upload((UploadModel)null));
		}

		[TestMethod()]
		public void UploadEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Upload("fu1", new UploadModel());

			//Assert
			TestHelper.AssertEqualHtml(string.Format(UPLOAD_TEMPLATE, "fu1", ""), html.ToHtmlString());
		}

		[TestMethod()]
		public void UploadFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Upload().Render();

			//Assert
			TestHelper.AssertEqualHtml(string.Format(UPLOAD_TEMPLATE, "Upload1", ""), html.ToHtmlString());
		}

		[TestMethod()]
		public void UploadFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().Upload().ID("fu1")).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(UPLOAD_ALL_OPTIONS_TEMPLATE, "fu1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void UploadFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			UploadModel model = SetAllOptions(helper.Infragistics().Upload()).Model;

			//Assert
			TestHelper.AssertEqualModels(UPLOAD_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void UploadFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Upload().ID("upload.id").Render();

			//Assert
			TestHelper.AssertEqualHtml(string.Format(UPLOAD_TEMPLATE, "upload.id", ""), html.ToHtmlString());
		}

		[TestMethod()]
		public void UploadFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().Upload().Render();
			MvcHtmlString html2 = helper.Infragistics().Upload().Render();

			//Assert
			TestHelper.AssertEqualHtml(string.Format(UPLOAD_TEMPLATE, "Upload1", ""), html1.ToHtmlString());
			TestHelper.AssertEqualHtml(string.Format(UPLOAD_TEMPLATE, "Upload2", ""), html2.ToHtmlString());
		}
	}
}
