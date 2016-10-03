using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Globalization;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class NumericEditorTests
	{
		private static readonly string NUMERIC_EDITOR_ALL_OPTIONS_JSON =
			"{ type: 4, " +
				"dataMode: 'double', " +
				"value: 0.5, " +
				"listItems: [ 0.6, 0.7 ], " +
				"minValue: 0.1, " +
				"maxValue: 0.9, " +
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
				"negativePattern: 'negPat', " +
				"maxDecimals: 18, " +
				"minDecimals: 19, " +
				"decimalSeparator: 'f', " +
				"groupSeparator: 'e', " +
				"scientificFormat: 'E+', " +
				"nullValue: 5.5, " +
				"validatorOptions: { " +
					"onchange: false, " +
					"onblur: true, " +
					"onsubmit: false, " +
					"formSubmit: true, " +
					"keepFocus: 'once', " +
					"showIcon: false, " +
					"alignment: 'right', " +
					"errorMessage: 'cust mess' }, " +
				"inputName: 'NumericEditor1', " +
				"_vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }";

		// {0} - numeric editor ID
		// {1} - numeric editor selector
		// {2} - numeric editor InputName
		private readonly string NUMERIC_EDITOR_TEMPLATE = 
"<input id=\"{0}\" />" +
"<input name=\"{2}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{1}').igEditor(" + 
"{{ type: 4, dataMode: 'double', inputName: '{2}', _vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }}" +
");}});\n" + "//]]>--></script>";

		// {0} - numeric editor ID
		// {1} - numeric editor InputName
		// {2} - numeric editor value
		private readonly string NUMERIC_EDITOR_WITH_VALUE_TEMPLATE =
"<input id=\"{0}\" />" +
"<input name=\"{1}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{0}').igEditor(" +
"{{ type: 4, dataMode: 'double', inputName: '{1}', value: {2}, _vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }}" +
");}});\n" + "//]]>--></script>";

		private readonly string NUMERIC_EDITOR_ALL_OPTIONS =
			string.Format(
"<span id=\"NumericEditor1\"></span>" +
"<input name=\"NumericEditor1\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" +
"$(function(){{$('#NumericEditor1').igEditor({0});}});\n" + "//]]>--></script>",
				NUMERIC_EDITOR_ALL_OPTIONS_JSON);

		private readonly NumericEditorModel Numeric_EDITOR_ALL_OPTIONS_MODEL =
			new NumericEditorModel
			{
				DataMode = NumericEditorDataMode.Double,
				Value = 0.5d,
				ListItems = new List<double> { 0.6d, 0.7d },
				MinValue = 0.1d,
				MaxValue = 0.9d,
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
				NegativePattern = "negPat",
				MaxDecimals = 18,
				MinDecimals = 19,
				DecimalSeparator = 'f',
				GroupSeparator = 'e',
				ScientificFormat = NumericEditorScientificFormat.EPlus,
				NullValue = 5.5d,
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

		private NumericEditorWrapper SetAllOptions(NumericEditorWrapper wrapper)
		{
			return wrapper
				.DataMode(NumericEditorDataMode.Double)
				.Value(0.5d)
				.ListItems(new List<double> { 0.6d, 0.7d })
				.MinValue(0.1d)
				.MaxValue(0.9d)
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
				.NegativePattern("negPat")
				.MaxDecimals(18)
				.MinDecimals(19)
				.DecimalSeparator('f')
				.GroupSeparator('e')
				.ScientificFormat(NumericEditorScientificFormat.EPlus)
				.NullValue(5.5d)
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
		public void NumericEditorNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().NumericEditor(null, new NumericEditorModel()));
		}

		[TestMethod()]
		public void NumericEditorEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().NumericEditor("", new NumericEditorModel()));
		}

		[TestMethod()]
		public void NumericEditorNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().NumericEditor("id1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().NumericEditor((NumericEditorModel)null));
		}

		[TestMethod()]
		public void NumericEditorEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().NumericEditor("id1", new NumericEditorModel());

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(NUMERIC_EDITOR_TEMPLATE, "id1", "id1", "id1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void NumericEditorFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().NumericEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					NUMERIC_EDITOR_TEMPLATE,
					"NumericEditor1",
					"NumericEditor1",
					"NumericEditor1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void NumericEditorForNoOptions()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer { Age = 6 }));

			//Act
			MvcHtmlString html = helper.Infragistics().NumericEditorFor(c => c.Age).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					NUMERIC_EDITOR_WITH_VALUE_TEMPLATE,
					"Age",
					"Age",
					"6"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void NumericEditorForNullExprFail()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer()));

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().NumericEditorFor<MyCustomer>(null).Render());
		}

		[TestMethod()]
		public void NumericEditorFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().NumericEditor()).Render();

			//Assert
			TestHelper.AssertEqualHtml(NUMERIC_EDITOR_ALL_OPTIONS, html.ToHtmlString());
		}

		[TestMethod()]
		public void NumericEditorModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().NumericEditor("NumericEditor1", Numeric_EDITOR_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				NUMERIC_EDITOR_ALL_OPTIONS,
				html.ToHtmlString());
		}

		[TestMethod()]
		public void NumericEditorFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			NumericEditorModel model = SetAllOptions(helper.Infragistics().NumericEditor()).Model;

			//Assert
			TestHelper.AssertEqualModels(Numeric_EDITOR_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void NumericEditorFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().NumericEditor().ID("id.with.dots").Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					NUMERIC_EDITOR_TEMPLATE, 
					"id.with.dots", 
					"id\\\\.with\\\\.dots", 
					"id.with.dots"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void NumericEditorFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().NumericEditor().Render();
			MvcHtmlString html2 = helper.Infragistics().NumericEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					NUMERIC_EDITOR_TEMPLATE,
					"NumericEditor1",
					"NumericEditor1",
					"NumericEditor1"), 
				html1.ToHtmlString());

			TestHelper.AssertEqualHtml(
				string.Format(
					NUMERIC_EDITOR_TEMPLATE,
					"NumericEditor2",
					"NumericEditor2",
					"NumericEditor2"),
				html2.ToHtmlString());
		}
	}
}
