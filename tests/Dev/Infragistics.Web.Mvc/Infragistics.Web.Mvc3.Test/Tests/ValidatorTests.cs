using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class ValidatorTests
	{
		private const string VALIDATOR_ALL_OPTIONS_JSON =
			"{ max: 0.6, " +
				"min: 0.7, " +
				"maxLength: 7, " +
				"minLength: 8, " +
				"animationShow: 9, " +
				"animationHide: 10, " +
				"required: true, " +
				"errorMessage: 'err', " +
				"regExp: 'reg exp', " +
				"alignment: 'right', " +
				"keepFocus: 'never', " +
				"showIcon: true, " +
				"onblur: false, " +
				"onchange: true, " +
				"onsubmit: false, " +
				"formSubmit: true, " +
				"maxValue: 'message 1', " +
				"range: 'message 2' }";

		// {0} - validator selector
		// {1} - validator options object
		private const string VALIDATOR_TEMPLATE = 
"<script type=\"text/javascript\">$(function () {{$('#{0}').igValidator({1});}});</script>";

		// {0} - validator ID
		private readonly string VALIDATOR_ALL_OPTIONS_TEMPLATE =
			string.Format(
				VALIDATOR_TEMPLATE.Replace("{{", "{{{{").Replace("}}", "}}}}"),
				"{0}",
				VALIDATOR_ALL_OPTIONS_JSON.Replace("{", "{{").Replace("}", "}}"));

		private readonly ValidatorModel VALIDATOR_ALL_OPTIONS_MODEL =
			new ValidatorModel
			{
				MaxValue = 0.6d,
				MinValue = 0.7d,
				MaxLength = 7,
				MinLength = 8,
				AnimationShowDuration = 9,
				AnimationHideDuration = 10,
				Required = true,
				ErrorMessage = "err",
				RegExp = "reg exp",
				Alignment = ValidatorAlignment.Right,
				KeepFocusOnError = ValidatorKeepFocus.Never,
				ShowIcon = true,
				ValidateOnBlur = false,
				ValidateOnChange = true,
				ValidateOnSubmit = false,
				ValidateOnFormSubmit = true,
				ConditionalMessages = new List<ValidatorErrorMessage> 
				{
					new ValidatorErrorMessage
					{
						Condition = ValidatorErrorMessageCondition.MaxValue,
						Message = "message 1"
					},
					new ValidatorErrorMessage
					{
						Condition = ValidatorErrorMessageCondition.Range,
						Message = "message 2"
					},
				}
			};

		private ValidatorWrapper SetAllOptions(ValidatorWrapper wrapper)
		{
			return wrapper
				.MaxValue(0.6d)
				.MinValue(0.7d)
				.MaxLength(7)
				.MinLength(8)
				.AnimationShowDuration(9)
				.AnimationHideDuration(10)
				.Required(true)
				.ErrorMessage("err")
				.RegExp("reg exp")
				.Alignment(ValidatorAlignment.Right)
				.KeepFocusOnError(ValidatorKeepFocus.Never)
				.ShowIcon(true)
				.ValidateOnBlur(false)
				.ValidateOnChange(true)
				.ValidateOnSubmit(false)
				.ValidateOnFormSubmit(true)
				.ConditionalMessages(b =>
				{
					b.AddErrorMessage()
					.Condition(ValidatorErrorMessageCondition.MaxValue)
					.Message("message 1");

					b.AddErrorMessage()
					.Condition(ValidatorErrorMessageCondition.Range)
					.Message("message 2");
				});
		}

		[TestMethod()]
		public void ValidatorNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Validator(null, new ValidatorModel()));
		}

		[TestMethod()]
		public void ValidatorEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().Validator("", new ValidatorModel()));
		}

		[TestMethod()]
		public void ValidatorNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Validator("val1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Validator(null));
		}

		[TestMethod()]
		public void ValidatorEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Validator("val1", new ValidatorModel());

			//Assert
			TestHelper.AssertEqualHtml(string.Format(VALIDATOR_TEMPLATE, "val1", ""), html.ToHtmlString());
		}

		[TestMethod()]
		public void ValidatorFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Validator().ID("val1").Render();

			//Assert
			TestHelper.AssertEqualHtml(string.Format(VALIDATOR_TEMPLATE, "val1", ""), html.ToHtmlString());
		}

		[TestMethod()]
		public void ValidatorFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().Validator().ID("val1")).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(VALIDATOR_ALL_OPTIONS_TEMPLATE, "val1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void ValidatorModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Validator("val1", VALIDATOR_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(VALIDATOR_ALL_OPTIONS_TEMPLATE, "val1"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void ValidatorFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			ValidatorModel model = SetAllOptions(helper.Infragistics().Validator()).Model;

			//Assert
			TestHelper.AssertEqualModels(VALIDATOR_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void ValidatorFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Validator().ID("id.with.dots").Render();

			//Assert
			TestHelper.AssertEqualHtml(string.Format(VALIDATOR_TEMPLATE, "id\\\\.with\\\\.dots", ""), html.ToHtmlString());
		}

		[TestMethod()]
		public void ValidatorFluentNoIDFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<InvalidOperationException>(
				() => helper.Infragistics().Validator().Render());
		}
	}
}
