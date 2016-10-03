using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Globalization;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class MaskEditorTests
	{
		private static readonly string MASK_EDITOR_ALL_OPTIONS_JSON =
			"{ type: 1, " +
				"dataMode: 'alltext', " +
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
				"promptChar: 'p', " +
				"padChar: 'c', " +
				"emptyChar: 'e', " +
				"hideMaskOnFocus: true, " +
				"toUpper: false, " +
				"toLower: true, " +
				"includeKeys: 'ABC', " +
				"excludeKeys: 'QWE', " +
				"listMatchIgnoreCase: false, " +
				"listMatchOnly: true, " +
				"listMatchContains: false, " +
				"listAutoComplete: true, " +
				"inputMask: '??##', " +
				"validatorOptions: { " +
					"onchange: false, " +
					"onblur: true, " +
					"onsubmit: false, " +
					"formSubmit: true, " +
					"keepFocus: 'once', " +
					"showIcon: false, " +
					"alignment: 'right', " +
					"errorMessage: 'cust mess' }, " +
				"inputName: 'MaskEditor1' }";

		// {0} - mask editor ID
		// {1} - mask editor selector
		// {2} - mask editor InputName
		private readonly string MASK_EDITOR_TEMPLATE = 
"<input id=\"{0}\" />" +
"<input name=\"{2}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{1}').igEditor(" + 
"{{ type: 1, dataMode: 'alltext', inputName: '{2}' }}" +
");}});\n" + "//]]>--></script>";

		// {0} - mask editor ID
		// {1} - mask editor InputName
		// {2} - mask editor value
		private readonly string MASK_EDITOR_WITH_VALUE_TEMPLATE =
"<input id=\"{0}\" />" +
"<input name=\"{1}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[" + 
"$(function(){{$('#{0}').igEditor(" +
"{{ type: 1, dataMode: 'alltext', inputName: '{1}', value: {2} }}" +
");}});\n" + "//]]>--></script>";

		private readonly string MASK_EDITOR_ALL_OPTIONS =
			string.Format(
"<span id=\"MaskEditor1\"></span>" +
"<input name=\"MaskEditor1\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" +
"$(function(){{$('#MaskEditor1').igEditor({0});}});\n" + "//]]>--></script>",
				MASK_EDITOR_ALL_OPTIONS_JSON);

		private readonly MaskEditorModel MASK_EDITOR_ALL_OPTIONS_MODEL =
			new MaskEditorModel
			{
				DataMode = MaskEditorDataMode.AllText,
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
				PromptCharacter = 'p',
				PadCharacter = 'c',
				EmptyCharacter = 'e',
				HideMaskOnFocus = true,
				ToUpper = false,
				ToLower = true,
				IncludeKeys = "ABC",
				ExcludeKeys = "QWE",
				ListMatchIgnoreCase = false,
				ListMatchOnly = true,
				ListMatchContains = false,
				ListAutoComplete = true,
				InputMask = "??##",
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

		private MaskEditorWrapper SetAllOptions(MaskEditorWrapper wrapper)
		{
			return wrapper
				.DataMode(MaskEditorDataMode.AllText)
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
				.PromptCharacter('p')
				.PadCharacter('c')
				.EmptyCharacter('e')
				.HideMaskOnFocus(true)
				.ToUpper(false)
				.ToLower(true)
				.IncludeKeys("ABC")
				.ExcludeKeys("QWE")
				.ListMatchIgnoreCase(false)
				.ListMatchOnly(true)
				.ListMatchContains(false)
				.ListAutoComplete(true)
				.InputMask("??##")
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
		public void MaskEditorNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().MaskEditor(null, new MaskEditorModel()));
		}

		[TestMethod()]
		public void MaskEditorEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().MaskEditor("", new MaskEditorModel()));
		}

		[TestMethod()]
		public void MaskEditorNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().MaskEditor("id1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().MaskEditor((MaskEditorModel)null));
		}

		[TestMethod()]
		public void MaskEditorEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().MaskEditor("id1", new MaskEditorModel());

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(MASK_EDITOR_TEMPLATE, "id1", "id1", "id1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void MaskEditorFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().MaskEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					MASK_EDITOR_TEMPLATE,
					"MaskEditor1",
					"MaskEditor1",
					"MaskEditor1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void MaskEditorForNoOptions()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer { Age = 6 }));

			//Act
			MvcHtmlString html = helper.Infragistics().MaskEditorFor(c => c.Age).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					MASK_EDITOR_WITH_VALUE_TEMPLATE,
					"Age",
					"Age",
					"'6'"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void MaskEditorForNullExprFail()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer()));

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().MaskEditorFor<MyCustomer>(null).Render());
		}

		[TestMethod()]
		public void MaskEditorFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().MaskEditor()).Render();

			//Assert
			TestHelper.AssertEqualHtml(MASK_EDITOR_ALL_OPTIONS, html.ToHtmlString());
		}

		[TestMethod()]
		public void MaskEditorModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().MaskEditor("MaskEditor1", MASK_EDITOR_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				MASK_EDITOR_ALL_OPTIONS,
				html.ToHtmlString());
		}

		[TestMethod()]
		public void MaskEditorFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MaskEditorModel model = SetAllOptions(helper.Infragistics().MaskEditor()).Model;

			//Assert
			TestHelper.AssertEqualModels(MASK_EDITOR_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void MaskEditorFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().MaskEditor().ID("id.with.dots").Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					MASK_EDITOR_TEMPLATE, 
					"id.with.dots", 
					"id\\\\.with\\\\.dots", 
					"id.with.dots"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void MaskEditorFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().MaskEditor().Render();
			MvcHtmlString html2 = helper.Infragistics().MaskEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					MASK_EDITOR_TEMPLATE,
					"MaskEditor1",
					"MaskEditor1",
					"MaskEditor1"), 
				html1.ToHtmlString());

			TestHelper.AssertEqualHtml(
				string.Format(
					MASK_EDITOR_TEMPLATE,
					"MaskEditor2",
					"MaskEditor2",
					"MaskEditor2"),
				html2.ToHtmlString());
		}
	}
}
