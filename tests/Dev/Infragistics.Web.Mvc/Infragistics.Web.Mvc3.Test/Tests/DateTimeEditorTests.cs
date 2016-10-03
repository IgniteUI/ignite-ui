using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Globalization;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class DateTimeEditorTests
	{
		private static readonly string DATETIME_EDITOR_ALL_OPTIONS_JSON =
			"{ type: 2, " +
				"dataMode: 'date', " +
				"value: new Date(2003, 3, 5, 6, 7, 8, 9), " +
				"listItems: [ new Date(2004, 4, 6, 7, 8, 9, 10), new Date(2005, 5, 7, 8, 9, 10, 11) ], " +
				"minValue: new Date(2001, 1, 3, 4, 5, 6, 7), " +
				"maxValue: new Date(2007, 7, 9, 10, 11, 12, 13), " +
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
				"regional: 'reg', " +
				"dateDisplayFormat: 'MMMM', " +
				"dateInputFormat: 'yyyy', " +
				"minNumberOfDateFields: 13, " +
				"promptChar: 'p', " +
				"hideMaskOnFocus: true, " +
				"validatorOptions: { " +
					"onchange: false, " +
					"onblur: true, " +
					"onsubmit: false, " +
					"formSubmit: true, " +
					"keepFocus: 'once', " +
					"showIcon: false, " +
					"alignment: 'right', " +
					"errorMessage: 'cust mess' }, " +
				"inputName: 'DateTimeEditor1' }";

		// {0} - datetime editor ID
		// {1} - datetime editor selector
		// {2} - datetime editor InputName
		private readonly string DATETIME_EDITOR_TEMPLATE = 
"<input id=\"{0}\" />" +
"<input name=\"{2}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{1}').igEditor(" + 
"{{ type: 2, dataMode: 'date', inputName: '{2}' }}" +
");}});\n" + "//]]>--></script>";

		// {0} - datetime editor ID
		// {1} - datetime editor InputName
		// {2} - datetime editor value
		private readonly string DATETIME_EDITOR_WITH_VALUE_TEMPLATE =
"<input id=\"{0}\" />" +
"<input name=\"{1}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{0}').igEditor(" +
"{{ type: 2, dataMode: 'date', inputName: '{1}', value: {2} }}" +
");}});\n" + "//]]>--></script>";

		private readonly string DATETIME_EDITOR_ALL_OPTIONS =
			string.Format(
"<span id=\"DateTimeEditor1\"></span>" +
"<input name=\"DateTimeEditor1\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" +
"$(function(){{$('#DateTimeEditor1').igEditor({0});}});\n" + "//]]>--></script>",
				DATETIME_EDITOR_ALL_OPTIONS_JSON);

		private readonly DateTimeEditorModel DATETIME_EDITOR_ALL_OPTIONS_MODEL =
			new DateTimeEditorModel
			{
				DataMode = DateTimeEditorDataMode.Date,
				Value = new DateTime(2003, 4, 5, 6, 7, 8, 9),
				ListItems = new List<DateTime> { new DateTime(2004, 5, 6, 7, 8, 9, 10), new DateTime(2005, 6, 7, 8, 9, 10, 11) },
				MinValue = new DateTime(2001, 2, 3, 4, 5, 6, 7),
				MaxValue = new DateTime(2007, 8, 9, 10, 11, 12, 13),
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
				Regional = "reg",
				DateDisplayFormat = "MMMM",
				DateInputFormat = "yyyy",
				MinNumberOfDateFields = 13,
				PromptCharacter = 'p',
				HideMaskOnFocus = true,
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

		private DateTimeEditorWrapper SetAllOptions(DateTimeEditorWrapper wrapper)
		{
			return wrapper
				.DataMode(DateTimeEditorDataMode.Date)
				.Value(new DateTime(2003, 4, 5, 6, 7, 8, 9))
				.ListItems(new List<DateTime> { new DateTime(2004, 5, 6, 7, 8, 9, 10), new DateTime(2005, 6, 7, 8, 9, 10, 11) })
				.MinValue(new DateTime(2001, 2, 3, 4, 5, 6, 7))
				.MaxValue(new DateTime(2007, 8, 9, 10, 11, 12, 13))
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
				.Regional("reg")
				.DateDisplayFormat("MMMM")
				.DateInputFormat("yyyy")
				.MinNumberOfDateFields(13)
				.PromptCharacter('p')
				.HideMaskOnFocus(true)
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
		public void DateTimeEditorNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().DateTimeEditor(null, new DateTimeEditorModel()));
		}

		[TestMethod()]
		public void DateTimeEditorEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().DateTimeEditor("", new DateTimeEditorModel()));
		}

		[TestMethod()]
		public void DateTimeEditorNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().DateTimeEditor("id1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().DateTimeEditor((DateTimeEditorModel)null));
		}

		[TestMethod()]
		public void DateTimeEditorEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().DateTimeEditor("id1", new DateTimeEditorModel());

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(DATETIME_EDITOR_TEMPLATE, "id1", "id1", "id1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DateTimeEditorFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().DateTimeEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					DATETIME_EDITOR_TEMPLATE,
					"DateTimeEditor1",
					"DateTimeEditor1",
					"DateTimeEditor1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DateTimeEditorForNoOptions()
		{
			//Arrange
			DateTime date = new DateTime(2000, 1, 2, 3, 4, 5, 6);
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer { BirthDate = date }));

			//Act
			MvcHtmlString html = helper.Infragistics().DateTimeEditorFor(c => c.BirthDate).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					DATETIME_EDITOR_WITH_VALUE_TEMPLATE,
					"BirthDate",
					"BirthDate",
					"new Date(2000, 0, 2, 3, 4, 5, 6)"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DateTimeEditorForNullExprFail()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer()));

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().DateTimeEditorFor<MyCustomer>(null).Render());
		}

		[TestMethod()]
		public void DateTimeEditorFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().DateTimeEditor()).Render();

			//Assert
			TestHelper.AssertEqualHtml(DATETIME_EDITOR_ALL_OPTIONS, html.ToHtmlString());
		}

		[TestMethod()]
		public void DateTimeEditorModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().DateTimeEditor("DateTimeEditor1", DATETIME_EDITOR_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				DATETIME_EDITOR_ALL_OPTIONS,
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DateTimeEditorFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			DateTimeEditorModel model = SetAllOptions(helper.Infragistics().DateTimeEditor()).Model;

			//Assert
			TestHelper.AssertEqualModels(DATETIME_EDITOR_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void DateTimeEditorFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().DateTimeEditor().ID("id.with.dots").Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(DATETIME_EDITOR_TEMPLATE, "id.with.dots", "id\\\\.with\\\\.dots", "id.with.dots"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DateTimeEditorFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().DateTimeEditor().Render();
			MvcHtmlString html2 = helper.Infragistics().DateTimeEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					DATETIME_EDITOR_TEMPLATE,
					"DateTimeEditor1",
					"DateTimeEditor1",
					"DateTimeEditor1"), 
				html1.ToHtmlString());

			TestHelper.AssertEqualHtml(
				string.Format(
					DATETIME_EDITOR_TEMPLATE,
					"DateTimeEditor2",
					"DateTimeEditor2",
					"DateTimeEditor2"),
				html2.ToHtmlString());
		}
	}
}
