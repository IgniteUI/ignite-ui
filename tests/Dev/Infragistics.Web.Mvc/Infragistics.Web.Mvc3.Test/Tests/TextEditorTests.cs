using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Globalization;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class TextEditorTests
	{
		private static readonly string TEXT_EDITOR_ALL_OPTIONS_JSON =
			"{ type: 0, " +
				"value: 'val1', " +
				"listItems: [ 'val3', 'val4' ], " +
				"button: 'dropdown', " +
				"textAlign: 'right', " +
				"selectionOnFocus: 1, " +
				"disabled: true, " +
				"readOnly: false, " +
				"spinOnReadOnly: true, " +
				"dropDownOnReadOnly: false, " +
				"width: 11, " +
				"height: 12, " +
				"hideEnterKey: true, " +
				"dropDownTriggers: 'ctrl+arrow', " +
				"nullText: 'some null text', " +
				"theme: 'some theme', " +
				"required: false, " +
				"listWidth: 14, " +
				"listMaxHeight: 15, " +
				"listColumns: 16, " +
				"animationShowDuration: 3, " +
				"animationHideDuration: 4, " +
				"listDropDownAsChild: false, " +
				"toUpper: false, " +
				"toLower: true, " +
				"includeKeys: 'ABC', " +
				"excludeKeys: 'QWE', " +
				"listMatchIgnoreCase: false, " +
				"listMatchOnly: true, " +
				"listMatchContains: false, " +
				"listAutoComplete: true, " +
				"validatorOptions: { " +
					"onchange: false, " +
					"onblur: true, " +
					"onsubmit: false, " +
					"formSubmit: true, " +
					"keepFocus: 'once', " +
					"showIcon: false, " +
					"alignment: 'right', " +
					"errorMessage: 'cust mess' }, " +
				"inputName: 'TextEditor1' }";

		// {0} - text editor ID
		// {1} - text editor selector
		private readonly string TEXT_EDITOR_TEMPLATE =
"<input id=\"{0}\" />" +
"<input name=\"{0}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{1}').igEditor(" +
"{{ type: 0, inputName: '{0}' }}" + 
");}});\n" + "//]]>--></script>";

		// {0} - text editor ID
		// {1} - text editor InputName
		private readonly string TEXT_EDITOR_MULTILINE_TEMPLATE =
"<textarea id=\"{0}\"></textarea>" +
"<input name=\"{1}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{0}').igEditor(" +
"{{ type: 0, inputName: '{1}' }}" +
");}});\n" + "//]]>--></script>";

		// {0} - text editor ID
		// {1} - text editor InputName
		// {2} - text editor value
		private readonly string TEXT_EDITOR_WITH_VALUE_TEMPLATE =
"<input id=\"{0}\" />" +
"<input name=\"{1}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{0}').igEditor(" +
"{{ type: 0, inputName: '{1}', value: {2} }}" +
");}});\n" + "//]]>--></script>";

		private readonly string TEXT_EDITOR_ALL_OPTIONS =
			string.Format(
"<span id=\"TextEditor1\"></span>" +
"<input name=\"TextEditor1\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" +
"$(function(){{$('#TextEditor1').igEditor({0});}});\n" + "//]]>--></script>",
				TEXT_EDITOR_ALL_OPTIONS_JSON);

		private readonly TextEditorModel TEXT_EDITOR_ALL_OPTIONS_MODEL =
			new TextEditorModel
			{
				TextMode = TextEditorTextMode.Text,
				Value = "val1",
				ListItems = new List<string> { "val3", "val4" },
				ButtonType = TextEditorButtonType.DropDown,
				TextAlignment = TextEditorTextAlignment.Right,
				SelectionOnFocus = TextEditorSelectionOnFocus.CaretToEnd,
				Disabled = true,
				ReadOnly = false,
				SpinOnReadOnly = true,
				DropDownOnReadOnly = false,
				Width = 11,
				Height = 12,
				HideEnterKey = true,
				DropDownTriggers = "ctrl+arrow",
				NullText = "some null text",
				Theme = "some theme",
				Required = false,
				ListWidth = 14,
				ListMaxHeight = 15,
				ListColumns = 16,
				AnimationShowDuration = 3,
				AnimationHideDuration = 4,
				ListDropDownAsChild = false,
				ToUpper = false,
				ToLower = true,
				IncludeKeys = "ABC",
				ExcludeKeys = "QWE",
				ListMatchIgnoreCase = false,
				ListMatchOnly = true,
				ListMatchContains = false,
				ListAutoComplete = true,
				ValidatorOptions = new EditorValidatorOptions
				{
					OnChange = false,
					OnBlur = true,
					OnSubmit = false,
					FormSubmit = true,
					KeepFocus = ValidatorKeepFocus.Once,
					ShowIcon = false,
					Alignment = ValidatorErrorLabelTextAlignment.Right,
					CustomErrorMessage = "cust mess"
				}
			};

		private TextEditorWrapper SetAllOptions(TextEditorWrapper wrapper)
		{
			return wrapper
				.TextMode(TextEditorTextMode.Text)
				.Value("val1")
				.ListItems(new List<string> { "val3", "val4" })
				.ButtonType(TextEditorButtonType.DropDown)
				.TextAlignment(TextEditorTextAlignment.Right)
				.SelectionOnFocus(TextEditorSelectionOnFocus.CaretToEnd)
				.Disabled(true)
				.ReadOnly(false)
				.SpinOnReadOnly(true)
				.DropDownOnReadOnly(false)
				.Width(11)
				.Height(12)
				.HideEnterKey(true)
				.DropDownTriggers("ctrl+arrow")
				.NullText("some null text")
				.Theme("some theme")
				.Required(false)
				.ListWidth(14)
				.ListMaxHeight(15)
				.ListColumns(16)
				.AnimationShowDuration(3)
				.AnimationHideDuration(4)
				.ListDropDownAsChild(false)
				.ToUpper(false)
				.ToLower(true)
				.IncludeKeys("ABC")
				.ExcludeKeys("QWE")
				.ListMatchIgnoreCase(false)
				.ListMatchOnly(true)
				.ListMatchContains(false)
				.ListAutoComplete(true)
				.ValidatorOptions(b =>
					b.OnChange(false)
					.OnBlur(true)
					.OnSubmit(false)
					.FormSubmit(true)
					.KeepFocus(ValidatorKeepFocus.Once)
					.ShowIcon(false)
					.Alignment(ValidatorErrorLabelTextAlignment.Right)
					.CustomErrorMessage("cust mess"));
		}

		[TestMethod()]
		public void TextEditorNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().TextEditor(null, new TextEditorModel()));
		}

		[TestMethod()]
		public void TextEditorEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().TextEditor("", new TextEditorModel()));
		}

		[TestMethod()]
		public void TextEditorNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().TextEditor("id1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().TextEditor((TextEditorModel)null));
		}

		[TestMethod()]
		public void TextEditorEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().TextEditor("id1", new TextEditorModel());

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(TEXT_EDITOR_TEMPLATE, "id1", "id1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void TextEditorFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().TextEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					TEXT_EDITOR_TEMPLATE,
					"TextEditor1",
					"TextEditor1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void TextEditorFluentMultiline()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().TextEditor().TextMode(TextEditorTextMode.Multiline).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					TEXT_EDITOR_MULTILINE_TEMPLATE,
					"TextEditor1",
					"TextEditor1"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void TextEditorForNoOptions()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer { Age = 6 }));

			//Act
			MvcHtmlString html = helper.Infragistics().TextEditorFor(c => c.Age).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					TEXT_EDITOR_WITH_VALUE_TEMPLATE,
					"Age",
					"Age",
					"'6'"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void TextEditorForNullExprFail()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer()));

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().TextEditorFor<MyCustomer>(null).Render());
		}

		[TestMethod()]
		public void TextEditorFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().TextEditor()).Render();

			//Assert
			TestHelper.AssertEqualHtml(TEXT_EDITOR_ALL_OPTIONS, html.ToHtmlString());
		}

		[TestMethod()]
		public void TextEditorModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().TextEditor("TextEditor1", TEXT_EDITOR_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				TEXT_EDITOR_ALL_OPTIONS,
				html.ToHtmlString());
		}

		[TestMethod()]
		public void TextEditorFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			TextEditorModel model = SetAllOptions(helper.Infragistics().TextEditor()).Model;

			//Assert
			TestHelper.AssertEqualModels(TEXT_EDITOR_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void TextEditorFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().TextEditor().ID("id.with.dots").Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					TEXT_EDITOR_TEMPLATE, 
					"id.with.dots",
					"id\\\\.with\\\\.dots"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void TextEditorFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().TextEditor().Render();
			MvcHtmlString html2 = helper.Infragistics().TextEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					TEXT_EDITOR_TEMPLATE,
					"TextEditor1",
					"TextEditor1"), 
				html1.ToHtmlString());

			TestHelper.AssertEqualHtml(
				string.Format(
					TEXT_EDITOR_TEMPLATE,
					"TextEditor2",
					"TextEditor2"),
				html2.ToHtmlString());
		}
	}
}
