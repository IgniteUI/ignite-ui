using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Globalization;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class PercentEditorTests
	{
		private static readonly string PERCENT_EDITOR_ALL_OPTIONS_JSON =
			"{ type: 6, " +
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
				"displayFactor: 100, " +
				"validatorOptions: { " +
					"onchange: false, " +
					"onblur: true, " +
					"onsubmit: false, " +
					"formSubmit: true, " +
					"keepFocus: 'once', " +
					"showIcon: false, " +
					"alignment: 'right', " +
					"errorMessage: 'cust mess' }, " +
				"inputName: 'PercentEditor1', " +
				"_vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }";

		// {0} - percent editor ID
		// {1} - percent editor selectior
		// {2} - percent editor InputName
		private readonly string PERCENT_EDITOR_TEMPLATE = 
"<input id=\"{0}\" />" +
"<input name=\"{2}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{1}').igEditor(" + 
"{{ type: 6, dataMode: 'double', inputName: '{2}', _vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }}" +
");}});\n" + "//]]>--></script>";

		// {0} - percent editor ID
		// {1} - percent editor InputName
		// {2} - percent editor value
		private readonly string PERCENT_EDITOR_WITH_VALUE_TEMPLATE =
"<input id=\"{0}\" />" +
"<input name=\"{1}\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" + 
"$(function(){{$('#{0}').igEditor(" +
"{{ type: 6, dataMode: 'double', inputName: '{1}', value: {2}, _vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }}" +
");}});\n" + "//]]>--></script>";

		private readonly string PERCENT_EDITOR_ALL_OPTIONS =
			string.Format(
"<span id=\"PercentEditor1\"></span>" +
"<input name=\"PercentEditor1\" type=\"hidden\" />" +
"<script type=\"text/javascript\">//<!--<![CDATA[\n" +
"$(function(){{$('#PercentEditor1').igEditor({0});}});\n" + "//]]>--></script>",
				PERCENT_EDITOR_ALL_OPTIONS_JSON);

		private readonly PercentEditorModel PERCENT_EDITOR_ALL_OPTIONS_MODEL =
			new PercentEditorModel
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
				DisplayFactor = 100,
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

		private PercentEditorWrapper SetAllOptions(PercentEditorWrapper wrapper)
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
				.DisplayFactor(100)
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
		public void PercentEditorNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().PercentEditor(null, new PercentEditorModel()));
		}

		[TestMethod()]
		public void PercentEditorEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().PercentEditor("", new PercentEditorModel()));
		}

		[TestMethod()]
		public void PercentEditorNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().PercentEditor("id1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().PercentEditor((PercentEditorModel)null));
		}

		[TestMethod()]
		public void PercentEditorEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().PercentEditor("id1", new PercentEditorModel());

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(PERCENT_EDITOR_TEMPLATE, "id1", "id1", "id1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void PercentEditorFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().PercentEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					PERCENT_EDITOR_TEMPLATE,
					"PercentEditor1",
					"PercentEditor1",
					"PercentEditor1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void PercentEditorForNoOptions()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer { Age = 6 }));

			//Act
			MvcHtmlString html = helper.Infragistics().PercentEditorFor(c => c.Age).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					PERCENT_EDITOR_WITH_VALUE_TEMPLATE,
					"Age",
					"Age",
					"6"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void PercentEditorForNullExprFail()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer()));

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().PercentEditorFor<MyCustomer>(null).Render());
		}

		[TestMethod()]
		public void PercentEditorFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().PercentEditor()).Render();

			//Assert
			TestHelper.AssertEqualHtml(PERCENT_EDITOR_ALL_OPTIONS, html.ToHtmlString());
		}

		[TestMethod()]
		public void PercentEditorModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().PercentEditor("PercentEditor1", PERCENT_EDITOR_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				PERCENT_EDITOR_ALL_OPTIONS,
				html.ToHtmlString());
		}

		[TestMethod()]
		public void PercentEditorFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			PercentEditorModel model = SetAllOptions(helper.Infragistics().PercentEditor()).Model;

			//Assert
			TestHelper.AssertEqualModels(PERCENT_EDITOR_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void PercentEditorFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().PercentEditor().ID("id.with.dots").Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					PERCENT_EDITOR_TEMPLATE, 
					"id.with.dots", 
					"id\\\\.with\\\\.dots", 
					"id.with.dots"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void PercentEditorFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().PercentEditor().Render();
			MvcHtmlString html2 = helper.Infragistics().PercentEditor().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					PERCENT_EDITOR_TEMPLATE,
					"PercentEditor1",
					"PercentEditor1",
					"PercentEditor1"), 
				html1.ToHtmlString());

			TestHelper.AssertEqualHtml(
				string.Format(
					PERCENT_EDITOR_TEMPLATE,
					"PercentEditor2",
					"PercentEditor2",
					"PercentEditor2"),
				html2.ToHtmlString());
		}
	}
}
