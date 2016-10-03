using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Globalization;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class RatingTests
	{
		private static readonly string RATING_ALL_OPTIONS_JSON =
			"{ " + 
				"value: 0.5, " +
				"voteCount: 3, " +
				"vertical: true, " +
				"precision: 'half', " +
				"disabled: false, " +
				"swapDirection: true, " +
				"focusable: false, " +
				"voteWidth: 10, " +
				"voteHeight: 11, " +
				"valueAsPercent: true, " +
				"roundedDecimalPlaces: 2, " +
				"theme: 'some theme', " +
				"precisionZeroVote: 0.6, " +
				"cssVotes: { " + 
					"0:{0:'empty css 0', 1:'selected css 0', 2:'hover css 0'}, " +
					"1:{0:'empty css 1', 1:'selected css 1', 2:'hover css 1'} " + 
				"}, " +
				"inputName: 'Rating1', " + 
				"_vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }";

		// {0} - rating ID
		// {1} - rating selector
		// {2} - rating InputName
		private readonly string RATING_TEMPLATE = 
"<div id=\"{0}\"><input name=\"{2}\" type=\"hidden\" /></div>\n" +
"<script type=\"text/javascript\">$(function () {{$('#{1}').igRating(" +
"{{ inputName: '{2}', _vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }}" + 
");}});</script>";

		// {0} - rating ID
		// {1} - rating InputName
		// {2} - rating value
		private readonly string RATING_WITH_VALUE_TEMPLATE =
"<div id=\"{0}\"><input name=\"{1}\" type=\"hidden\" /></div>\n" +
"<script type=\"text/javascript\">$(function () {{$('#{0}').igRating(" +
"{{ inputName: '{1}', value: {2}, _vsFormat: '" + CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator + "' }}" +
");}});</script>";

		private readonly string RATING_ALL_OPTIONS =
			string.Format(
"<div id=\"Rating1\"><input name=\"Rating1\" type=\"hidden\" /></div>\n" +
"<script type=\"text/javascript\">$(function () {{$('#Rating1').igRating({0});}});</script>",
				RATING_ALL_OPTIONS_JSON);

		private readonly RatingModel RATING_ALL_OPTIONS_MODEL =
			new RatingModel
			{
				Value = 0.5d,
				VoteCount = 3,
				Vertical = true,
				Precision = RatingPrecision.Half,
				Disabled = false,
				SwapDirection = true,
				Focusable = false,
				VoteItemWidth = 10,
				VoteItemHeight = 11,
				ValueAsPercent = true,
				RoundedDecimalPlaces = 2,
				Theme = "some theme",
				PrecisionZeroVote = 0.6d,
				CssVotes = new List<RatingVoteCSS>
				{
					new RatingVoteCSS
					{
						ItemIndex = 0,
						EmptyCss = "empty css 0",
						HoverCss = "hover css 0",
						SelectedCss = "selected css 0",
					},
					new RatingVoteCSS
					{
						ItemIndex = 1,
						EmptyCss = "empty css 1",
						HoverCss = "hover css 1",
						SelectedCss = "selected css 1",
					},
					new RatingVoteCSS
					{
						ItemIndex = 2,
					},
				}
			};

		private RatingWrapper SetAllOptions(RatingWrapper wrapper)
		{
			return wrapper
				.Value(0.5d)
				.VoteCount(3)
				.Vertical(true)
				.Precision(RatingPrecision.Half)
				.Disabled(false)
				.SwapDirection(true)
				.Focusable(false)
				.VoteItemWidth(10)
				.VoteItemHeight(11)
				.ValueAsPercent(true)
				.RoundedDecimalPlaces(2)
				.Theme("some theme")
				.PrecisionZeroVote(0.6d)
				.CssVotes(b =>
				{
					b.AddVoteCSS()
					.ItemIndex(0)
					.EmptyCss("empty css 0")
					.HoverCss("hover css 0")
					.SelectedCss("selected css 0");

					b.AddVoteCSS()
					.ItemIndex(1)
					.EmptyCss("empty css 1")
					.HoverCss("hover css 1")
					.SelectedCss("selected css 1");

					b.AddVoteCSS()
					.ItemIndex(2);
				});
		}

		[TestMethod()]
		public void RatingNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Rating(null, new RatingModel()));
		}

		[TestMethod()]
		public void RatingEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().Rating("", new RatingModel()));
		}

		[TestMethod()]
		public void RatingNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Rating("id1", (RatingModel)null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Rating((RatingModel)null));
		}

		[TestMethod()]
		public void RatingEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Rating("id1", new RatingModel());

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(RATING_TEMPLATE, "id1", "id1", "id1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void RatingFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Rating().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					RATING_TEMPLATE, 
					"Rating1", 
					"Rating1", 
					"Rating1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void RatingForNoOptions()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer { Age = 6 }));

			//Act
			MvcHtmlString html = helper.Infragistics().RatingFor(c => c.Age).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(RATING_WITH_VALUE_TEMPLATE, "Age", "Age", "6"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void RatingForNullExprFail()
		{
			//Arrange
			HtmlHelper<MyCustomer> helper = MvcHelper.GetHtmlHelper(
				new ViewDataDictionary<MyCustomer>(new MyCustomer()));

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().RatingFor<MyCustomer>(null).Render());
		}

		[TestMethod()]
		public void RatingFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().Rating()).Render();

			//Assert
			TestHelper.AssertEqualHtml(RATING_ALL_OPTIONS, html.ToHtmlString());
		}

		[TestMethod()]
		public void RatingModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Rating("Rating1", RATING_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				RATING_ALL_OPTIONS,
				html.ToHtmlString());
		}

		[TestMethod()]
		public void RatingFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			RatingModel model = SetAllOptions(helper.Infragistics().Rating()).Model;

			//Assert
			TestHelper.AssertEqualModels(RATING_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void RatingFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().Rating().ID("id.with.dots").Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					RATING_TEMPLATE, 
					"id.with.dots", 
					"id\\\\.with\\\\.dots", 
					"id.with.dots"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void RatingFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().Rating().Render();
			MvcHtmlString html2 = helper.Infragistics().Rating().Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(
					RATING_TEMPLATE, 
					"Rating1", 
					"Rating1",
					"Rating1"), 
				html1.ToHtmlString());

			TestHelper.AssertEqualHtml(
				string.Format(
					RATING_TEMPLATE,
					"Rating2",
					"Rating2",
					"Rating2"),
				html2.ToHtmlString());
		}
	}
}
