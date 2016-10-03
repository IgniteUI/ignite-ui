using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Globalization;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class CurrencyEditorTests
	{
		private static readonly string CURRENCY_EDITOR_ALL_OPTIONS_JSON =
			"{ type: 5, " +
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
				"positivePattern: 'posPat', " +
				"negativePattern: 'negPat', " +
				"symbol: 'sym', " +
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
				"inputName: 'CurrencyEditor1', " +
				"_vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }";

		// {0} - currency editor ID
		// {1} - currency editor selector
		// {2} - currency editor InputName
		private readonly string CURRENCY_EDITOR_TEMPLATE = 
"<input id=\"{0}\" />" +
"<input name=\"{2}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{1}').igEditor(" + 
"{{ type: 5, dataMode: 'double', inputName: '{2}', _vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }}" +
");}});\n" + "//]]>--></script>";

		// {0} - currency editor ID
		// {1} - currency editor InputName
		// {2} - currency editor value
		private readonly string CURRENCY_EDITOR_WITH_VALUE_TEMPLATE =
"<input id=\"{0}\" /><input name=\"{1}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{0}').igEditor(" +
"{{ type: 5, dataMode: 'double', inputName: '{1}', value: {2}, _vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }}" +
");}});\n" + "//]]>--></script>";

		private readonly string CURRENCY_EDITOR_ALL_OPTIONS =
			string.Format(
"<span id=\"CurrencyEditor1\"></span>" +
"<input name=\"CurrencyEditor1\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[$(function(){{$('#CurrencyEditor1').igEditor({0});}});//]]>--></script>",
				CURRENCY_EDITOR_ALL_OPTIONS_JSON);

		private readonly CurrencyEditorModel CURRENCY_EDITOR_ALL_OPTIONS_MODEL =
			new CurrencyEditorModel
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
				PositivePattern = "posPat",
				NegativePattern = "negPat",
				Symbol = "sym",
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

		private CurrencyEditorWrapper SetAllOptions(CurrencyEditorWrapper wrapper)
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
				.PositivePattern("posPat")
				.NegativePattern("negPat")
				.Symbol("sym")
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
		public void CurrencyEditorNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().CurrencyEditor(null, new CurrencyEditorModel()));
		}

		[TestMethod()]
		public void CurrencyEditorEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().CurrencyEditor("", new CurrencyEditorModel()));
		}

		[TestMethod()]
		public void CurrencyEditorNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().CurrencyEditor("id1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().CurrencyEditor((CurrencyEditorModel)null));
		}

		[TestMethod()]
		public void CurrencyEditorEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().CurrencyEditor("id1", new CurrencyEditorModel());

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(CURRENCY_EDITOR_TEMPLATE, "id1", "id1", "id1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void CurrencyEditorFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().CurrencyEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					CURRENCY_EDITOR_TEMPLATE, 
					"CurrencyEditor1", 
					"CurrencyEditor1", 
					"CurrencyEditor1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void CurrencyEditorForNoOptions()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer { Age = 6 }));

			//Act
			MvcHtmlString html = helper.Infragistics().CurrencyEditorFor(c => c.Age).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(CURRENCY_EDITOR_WITH_VALUE_TEMPLATE, "Age", "Age", "6"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void CurrencyEditorForNullExprFail()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer()));

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().CurrencyEditorFor<MyCustomer>(null).Render());
		}

		[TestMethod()]
		public void CurrencyEditorFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().CurrencyEditor()).Render();

			//Assert
			TestHelper.AssertEqualHtml(CURRENCY_EDITOR_ALL_OPTIONS, html.ToHtmlString());
		}

		[TestMethod()]
		public void CurrencyEditorModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().CurrencyEditor("CurrencyEditor1", CURRENCY_EDITOR_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				CURRENCY_EDITOR_ALL_OPTIONS,
				html.ToHtmlString());
		}

		[TestMethod()]
		public void CurrencyEditorFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			CurrencyEditorModel model = SetAllOptions(helper.Infragistics().CurrencyEditor()).Model;

			//Assert
			TestHelper.AssertEqualModels(CURRENCY_EDITOR_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void CurrencyEditorFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().CurrencyEditor().ID("id.with.dots").Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(CURRENCY_EDITOR_TEMPLATE, "id.with.dots", "id\\\\.with\\\\.dots", "id.with.dots"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void CurrencyEditorFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().CurrencyEditor().Render();
			MvcHtmlString html2 = helper.Infragistics().CurrencyEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					CURRENCY_EDITOR_TEMPLATE, 
					"CurrencyEditor1", 
					"CurrencyEditor1",
					"CurrencyEditor1"), 
				html1.ToHtmlString());

			TestHelper.AssertEqualHtml(
				string.Format(
					CURRENCY_EDITOR_TEMPLATE,
					"CurrencyEditor2",
					"CurrencyEditor2",
					"CurrencyEditor2"),
				html2.ToHtmlString());
		}
	}
}
