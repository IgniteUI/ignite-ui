using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Globalization;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class DatePickerTests
	{
		private static readonly string DATE_PICKER_ALL_OPTIONS_JSON =
			"{ type: 3, " +
				"button: 'dropdown', " +
				"dataMode: 'date', " +
				"value: new Date(2003, 3, 5, 6, 7, 8, 9), " +
				"minValue: new Date(2001, 1, 3, 4, 5, 6, 7), " +
				"maxValue: new Date(2007, 7, 9, 10, 11, 12, 13), " +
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
				"animationShowDuration: 3, " +
				"animationHideDuration: 4, " +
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
				"inputName: 'DatePicker1' }";

		// {0} - Date Picker ID
		// {1} - Date Picker selector
		// {2} - Date Picker InputName
		private readonly string DATE_PICKER_TEMPLATE =
"<span id=\"{0}\"></span>" +
"<input type=\"hidden\" name=\"{2}\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{1}').igEditor(" +
"{{ type: 3, button: 'dropdown', dataMode: 'date', inputName: '{2}' }}" +
");}});\n" + "//]]>--></script>";

		// {0} - Date Picker ID
		// {1} - Date Picker InputName
		// {2} - Date Picker value
		private readonly string DATE_PICKER_WITH_VALUE_TEMPLATE =
"<span id=\"{0}\"></span>" +
"<input type=\"hidden\" name=\"{1}\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[" + 
"$(function(){{$('#{0}').igEditor(" +
"{{ type: 3, button: 'dropdown', dataMode: 'date', inputName: '{1}', value: {2} }}" +
");}});\n" + "//]]>--></script>";

		private readonly string DATE_PICKER_ALL_OPTIONS =
			string.Format(
"<span id=\"DatePicker1\"></span>" +
"<input type=\"hidden\" name=\"DatePicker1\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" +
"$(function(){{$('#DatePicker1').igEditor({0});}});\n" + "//]]>--></script>",
				DATE_PICKER_ALL_OPTIONS_JSON);

		private readonly DatePickerModel DATE_PICKER_ALL_OPTIONS_MODEL =
			new DatePickerModel
			{
				DataMode = DateTimeEditorDataMode.Date,
				Value = new DateTime(2003, 4, 5, 6, 7, 8, 9),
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
				AnimationShowDuration = 3,
				AnimationHideDuration = 4,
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

		private DatePickerWrapper SetAllOptions(DatePickerWrapper wrapper)
		{
			return wrapper
				.DataMode(DateTimeEditorDataMode.Date)
				.Value(new DateTime(2003, 4, 5, 6, 7, 8, 9))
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
				.AnimationShowDuration(3)
				.AnimationHideDuration(4)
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
		public void DatePickerNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().DatePicker(null, new DatePickerModel()));
		}

		[TestMethod()]
		public void DatePickerEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().DatePicker("", new DatePickerModel()));
		}

		[TestMethod()]
		public void DatePickerNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().DatePicker("id1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().DatePicker((DatePickerModel)null));
		}

		[TestMethod()]
		public void DatePickerEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().DatePicker("id1", new DatePickerModel());

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(DATE_PICKER_TEMPLATE, "id1", "id1", "id1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DatePickerFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().DatePicker().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					DATE_PICKER_TEMPLATE,
					"DatePicker1",
					"DatePicker1",
					"DatePicker1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DatePickerForNoOptions()
		{
			//Arrange
			DateTime date = new DateTime(2000, 1, 2, 3, 4, 5, 6);
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer { BirthDate = date }));

			//Act
			MvcHtmlString html = helper.Infragistics().DatePickerFor(c => c.BirthDate).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					DATE_PICKER_WITH_VALUE_TEMPLATE,
					"BirthDate",
					"BirthDate",
					"new Date(2000, 0, 2, 3, 4, 5, 6)"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DatePickerForNullExprFail()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer()));

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().DatePickerFor<MyCustomer>(null).Render());
		}

		[TestMethod()]
		public void DatePickerFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().DatePicker()).Render();

			//Assert
			TestHelper.AssertEqualHtml(DATE_PICKER_ALL_OPTIONS, html.ToHtmlString());
		}

		[TestMethod()]
		public void DatePickerModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().DatePicker("DatePicker1", DATE_PICKER_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				DATE_PICKER_ALL_OPTIONS,
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DatePickerFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			DatePickerModel model = SetAllOptions(helper.Infragistics().DatePicker()).Model;

			//Assert
			TestHelper.AssertEqualModels(DATE_PICKER_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void DatePickerFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().DatePicker().ID("id.with.dots").Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(DATE_PICKER_TEMPLATE, "id.with.dots", "id\\\\.with\\\\.dots", "id.with.dots"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void DatePickerFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().DatePicker().Render();
			MvcHtmlString html2 = helper.Infragistics().DatePicker().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					DATE_PICKER_TEMPLATE,
					"DatePicker1",
					"DatePicker1",
					"DatePicker1"), 
				html1.ToHtmlString());

			TestHelper.AssertEqualHtml(
				string.Format(
					DATE_PICKER_TEMPLATE,
					"DatePicker2",
					"DatePicker2",
					"DatePicker2"),
				html2.ToHtmlString());
		}
	}
}
