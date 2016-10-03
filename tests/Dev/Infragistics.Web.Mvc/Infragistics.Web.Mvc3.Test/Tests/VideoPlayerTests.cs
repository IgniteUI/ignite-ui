using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;

namespace Infragistics.Web.Mvc3.Test
{
	[TestClass()]
	public class VideoPlayerTests
	{
		private const string VIDEO_PLAYER_ALL_OPTIONS_JSON =
			"{ sources: [ 's1', 's2' ], " +
				"width: 'widthValue', " +
				"height: 'heightValue', " +
				"posterUrl: 'posterUrlValue', " +
				"preload: true, " +
				"autoplay: false, " +
				"autohide: true, " +
				"volumeAutohideDelay: 1, " +
				"centerButtonHideDelay: 2, " +
				"loop: false, " +
				"browserControls: true, " +
				"fullscreen: false, " +
				"volume: 1.5, " +
				"muted: true, " +
				"title: 'titleValue', " +
				"showSeekTime: true, " +
				"progressLabelFormat: 'progressLabelFormatValue', " +
				"bookmarks: [ " +
					"{ " +
						"time: 1, " +
						"title: 'titleValue1', " +
						"disabled: false " +
					"}, " +
					"{ " +
						"time: 2, " +
						"title: 'titleValue2', " +
						"disabled: true " +
					"} " +
				"], " +
				"relatedVideos: [ " +
					"{ " +
						"imageUrl: 'imageUrlValue1', " +
						"title: 'titleValue1', " +
						"width: 'widthValue1', " +
						"height: 'heightValue1', " +
						"link: 'linkValue1', " +
						"sources: [ 's11', 's21', 's31' ], " +
						"css: 'cssValue1' " +
					"}, " +
					"{ " +
						"imageUrl: 'imageUrlValue2', " +
						"title: 'titleValue2', " +
						"width: 'widthValue2', " +
						"height: 'heightValue2', " +
						"link: 'linkValue2', " +
						"sources: [ 's12', 's22', 's32' ], " +
						"css: 'cssValue2' " +
					"} " +
				"], " +
				"banners: [ " +
					"{ " + 
						"imageUrl: 'img url1', " +
						"times: [ 1, 2, 3 ], " +
						"closeBanner: true, " +
						"animate: false, " +
						"visible: true, " +
						"duration: 15, " +
						"autohide: false, " +
						"hidedelay: 16, " +
						"link: 'linkValue1', " +
						"width: 'widthValue1', " +
						"height: 'heightValue1', " +
						"css: 'cssValue1' " + 
					"}, " +
					"{ " +
						"imageUrl: 'img url2', " +
						"times: [ 4, 5, 6 ], " +
						"closeBanner: true, " +
						"animate: false, " +
						"visible: true, " +
						"duration: 17, " +
						"autohide: false, " +
						"hidedelay: 18, " +
						"link: 'linkValue2', " +
						"width: 'widthValue2', " +
						"height: 'heightValue2', " +
						"css: 'cssValue2' " +
					"} " +
				"], " +
				"commercials: { " +
					"linkedCommercials: [ " +
						"{ " +
							"sources: [ 'ss11', 'ss21', 'ss31' ], " +
							"startTime: 1, " +
							"link: 'linkValue11', " +
							"title: 'titleValue11' " +
						"}, " +
						"{ " +
							"sources: [ 'ss12', 'ss22', 'ss32' ], " +
							"startTime: 2, " +
							"link: 'linkValue12', " +
							"title: 'titleValue12' " +
						"}, " +
						"{ " +
							"sources: [ 'ss13', 'ss23', 'ss33' ], " +
							"startTime: 3, " +
							"link: 'linkValue13', " +
							"title: 'titleValue13' " +
						"} " +
					"], " +
					"embeddedCommercials: [ " +
						"{ " +
							"startTime: 141, " +
							"endTime: 151, " +
							"link: 'link1', " +
							"title: 'title1' " +
						"}, " +
						"{ " +
							"startTime: 142, " +
							"endTime: 152, " +
							"link: 'link2', " +
							"title: 'title2' " +
						"} " +
					"], " +
					"alwaysPlayCommercials: true, " +
					"showBookmarks: false, " +
					"adMessage: { " +
						"animate: true, " +
						"autoHide: false, " +
						"hideDelay: 17, " +
						"animationDuration: 18 " +
					"} " +
				"} }";

		// {0} - video player ID
		// {1} - video player options object
		private const string VIDEO_PLAYER_TEMPLATE = "<div id=\"{0}\"></div>\r\n<script type=\"text/javascript\">$(function () {{$('#{0}').igVideoPlayer({1});}});</script>";

		// {0} - video player ID
		private readonly string VIDEO_PLAYER_ALL_OPTIONS_TEMPLATE =
			string.Format(
				VIDEO_PLAYER_TEMPLATE.Replace("{{", "{{{{").Replace("}}", "}}}}"),
				"{0}",
				VIDEO_PLAYER_ALL_OPTIONS_JSON.Replace("{", "{{").Replace("}", "}}"));

		private readonly VideoPlayerModel VIDEO_PLAYER_ALL_OPTIONS_MODEL =
			new VideoPlayerModel
			{
				Sources = new List<string> { "s1", "s2" },
				Width = "widthValue",
				Height = "heightValue",
				PosterUrl = "posterUrlValue",
				Preload = true,
				Autoplay = false,
				Autohide = true,
				VolumeAutohideDelay = 1,
				CenterButtonHideDelay = 2,
				Loop = false,
				BrowserControls = true,
				Fullscreen = false,
				Volume = 1.5d,
				Muted = true,
				Title = "titleValue",
				ShowSeekTime = true,
				ProgressLabelFormat = "progressLabelFormatValue",
				Bookmarks = new List<VideoPlayerBookmark>
				{
					new VideoPlayerBookmark
					{
						Time = 1,
						Title = "titleValue1",
						Disabled = false
					},
					new VideoPlayerBookmark
					{
						Time = 2,
						Title = "titleValue2",
						Disabled = true
					}
				},
				RelatedVideos = new List<VideoPlayerRelatedVideo>
				{
					new VideoPlayerRelatedVideo
					{
						ImageUrl = "imageUrlValue1",
						Title = "titleValue1",
						Width = "widthValue1",
						Height = "heightValue1",
						Link = "linkValue1",
						Sources = new List<string> { "s11", "s21", "s31" },
						CSS = "cssValue1"
					},
					new VideoPlayerRelatedVideo
					{
						ImageUrl = "imageUrlValue2",
						Title = "titleValue2",
						Width = "widthValue2",
						Height = "heightValue2",
						Link = "linkValue2",
						Sources = new List<string> { "s12", "s22", "s32" },
						CSS = "cssValue2"
					}
				},
				Banners = new List<VideoPlayerBanner>
				{
					new VideoPlayerBanner
					{
						ImageUrl = "img url1",
						Times = new List<int> { 1, 2, 3 },
						CloseBanner = true,
						Animate = false,
						Visible = true,
						Duration = 15,
						Autohide = false,
						Hidedelay = 16,
						Link = "linkValue1",
						Width = "widthValue1",
						Height = "heightValue1",
						CSS = "cssValue1"
					},
					new VideoPlayerBanner
					{
						ImageUrl = "img url2",
						Times = new List<int> { 4, 5, 6 },
						CloseBanner = true,
						Animate = false,
						Visible = true,
						Duration = 17,
						Autohide = false,
						Hidedelay = 18,
						Link = "linkValue2",
						Width = "widthValue2",
						Height = "heightValue2",
						CSS = "cssValue2"
					}
				},
				CommercialOptions = new VideoPlayerCommercialOptions
				{
					LinkedCommercials = new List<VideoPlayerLinkedCommercial>
					{
						new VideoPlayerLinkedCommercial
						{
							Sources = new List<string> { "ss11", "ss21", "ss31" },
							StartTime = 1,
							Link = "linkValue11",
							Title = "titleValue11"
						},
						new VideoPlayerLinkedCommercial
						{
							Sources = new List<string> { "ss12", "ss22", "ss32" },
							StartTime = 2,
							Link = "linkValue12",
							Title = "titleValue12"
						},
						new VideoPlayerLinkedCommercial
						{
							Sources = new List<string> { "ss13", "ss23", "ss33" },
							StartTime = 3,
							Link = "linkValue13",
							Title = "titleValue13"
						}
					},
					EmbeddedCommercials = new List<VideoPlayerEmbeddedCommercial>
					{
						new VideoPlayerEmbeddedCommercial
						{
							StartTime = 141,
							EndTime = 151,
							Link = "link1",
							Title = "title1"
						},
						new VideoPlayerEmbeddedCommercial
						{
							StartTime = 142,
							EndTime = 152,
							Link = "link2",
							Title = "title2"
						}
					},
					AlwaysPlayCommercials = true,
					ShowBookmarks = false,
					AdMessageOptions = new VideoPlayerAdMessageOptions
					{
						Animate = true,
						AutoHide = false,
						HideDelay = 17,
						AnimationDuration = 18
					}
				}
			};

		private VideoPlayerWrapper SetAllOptions(VideoPlayerWrapper wrapper)
		{
			return wrapper
				.Sources(new List<string> { "s1", "s2" })
				.Width("widthValue")
				.Height("heightValue")
				.PosterUrl("posterUrlValue")
				.Preload(true)
				.Autoplay(false)
				.Autohide(true)
				.VolumeAutohideDelay(1)
				.CenterButtonHideDelay(2)
				.Loop(false)
				.BrowserControls(true)
				.Fullscreen(false)
				.Volume(1.5d)
				.Muted(true)
				.Title("titleValue")
				.ShowSeekTime(true)
				.ProgressLabelFormat("progressLabelFormatValue")
				.Bookmarks(b =>
					{
						b.AddBookmark().Time(1).Title("titleValue1").Disabled(false);
						b.AddBookmark().Time(2).Title("titleValue2").Disabled(true);
					})
				.RelatedVideos(b =>
					{
						b.AddRelatedVideo().
							ImageUrl("imageUrlValue1")
							.Title("titleValue1")
							.Width("widthValue1")
							.Height("heightValue1")
							.Link("linkValue1")
							.Sources(new List<string> { "s11", "s21", "s31" })
							.CSS("cssValue1");
						b.AddRelatedVideo().
							ImageUrl("imageUrlValue2")
							.Title("titleValue2")
							.Width("widthValue2")
							.Height("heightValue2")
							.Link("linkValue2")
							.Sources(new List<string> { "s12", "s22", "s32" })
							.CSS("cssValue2");
					})
				.Banners(b => 
				{
					b.AddBanner()
					.ImageUrl("img url1")
					.Times(new List<int> { 1, 2, 3 })
					.CloseBanner(true)
					.Animate(false)
					.Visible(true)
					.Duration(15)
					.Autohide(false)
					.Hidedelay(16)
					.Link("linkValue1")
					.Width("widthValue1")
					.Height("heightValue1")
					.CSS("cssValue1");

					b.AddBanner()
					.ImageUrl("img url2")
					.Times(new List<int> { 4, 5, 6 })
					.CloseBanner(true)
					.Animate(false)
					.Visible(true)
					.Duration(17)
					.Autohide(false)
					.Hidedelay(18)
					.Link("linkValue2")
					.Width("widthValue2")
					.Height("heightValue2")
					.CSS("cssValue2");
				})
				.CommercialOptions(w =>
					w.LinkedCommercials(b1 =>
						{
							b1.AddLinkedCommercial()
								.Sources(new List<string> { "ss11", "ss21", "ss31" })
								.StartTime(1)
								.Link("linkValue11")
								.Title("titleValue11");
							b1.AddLinkedCommercial()
								.Sources(new List<string> { "ss12", "ss22", "ss32" })
								.StartTime(2)
								.Link("linkValue12")
								.Title("titleValue12");
							b1.AddLinkedCommercial()
								.Sources(new List<string> { "ss13", "ss23", "ss33" })
								.StartTime(3)
								.Link("linkValue13")
								.Title("titleValue13");
						})
					.EmbeddedCommercials(b2 =>
						{
							b2.AddEmbeddedCommercial()
								.StartTime(141)
								.EndTime(151)
								.Link("link1")
								.Title("title1");
							b2.AddEmbeddedCommercial()
								.StartTime(142)
								.EndTime(152)
								.Link("link2")
								.Title("title2");
						})
					.AlwaysPlayCommercials(true)
					.ShowBookmarks(false)
					.AdMessageOptions(w1 => w1.Animate(true).AutoHide(false).HideDelay(17).AnimationDuration(18)));
		}

		[TestMethod()]
		public void VideoPlayerNullIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().VideoPlayer(null, new VideoPlayerModel()));
		}

		[TestMethod()]
		public void VideoPlayerEmptyIdFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentException>(
				() => helper.Infragistics().VideoPlayer("", new VideoPlayerModel()));
		}

		[TestMethod()]
		public void VideoPlayerNullModelFail()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act & Assert
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().VideoPlayer("vp1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().VideoPlayer((VideoPlayerModel)null));
		}

		[TestMethod()]
		public void VideoPlayerEmptyModel()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().VideoPlayer("vp1", new VideoPlayerModel());

			//Assert
			TestHelper.AssertEqualHtml(string.Format(VIDEO_PLAYER_TEMPLATE, "vp1", ""), html.ToHtmlString());
		}

		[TestMethod()]
		public void VideoPlayerFluentNoOptions()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().VideoPlayer().Render();

			//Assert
			TestHelper.AssertEqualHtml(string.Format(VIDEO_PLAYER_TEMPLATE, "VideoPlayer1", ""), html.ToHtmlString());
		}

		[TestMethod()]
		public void VideoPlayerFluentAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = SetAllOptions(helper.Infragistics().VideoPlayer().ID("vp1")).Render();

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(VIDEO_PLAYER_ALL_OPTIONS_TEMPLATE, "vp1"), 
				html.ToHtmlString());
		}

		[TestMethod()]
		public void VideoPlayerModelAll()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().VideoPlayer("vp1", VIDEO_PLAYER_ALL_OPTIONS_MODEL);

			//Assert
			TestHelper.AssertEqualHtml(
				string.Format(VIDEO_PLAYER_ALL_OPTIONS_TEMPLATE, "vp1"),
				html.ToHtmlString());
		}

		[TestMethod()]
		public void VideoPlayerFluentModelEquals()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			VideoPlayerModel model = SetAllOptions(helper.Infragistics().VideoPlayer()).Model;

			//Assert
			TestHelper.AssertEqualModels(VIDEO_PLAYER_ALL_OPTIONS_MODEL, model);
		}

		[TestMethod()]
		public void VideoPlayerFluentIDWithDots()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html = helper.Infragistics().VideoPlayer().ID("video.player").Render();

			//Assert
			TestHelper.AssertEqualHtml(string.Format(VIDEO_PLAYER_TEMPLATE, "video.player", ""), html.ToHtmlString());
		}

		[TestMethod()]
		public void VideoPlayerFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().VideoPlayer().Render();
			MvcHtmlString html2 = helper.Infragistics().VideoPlayer().Render();

			//Assert
			TestHelper.AssertEqualHtml(string.Format(VIDEO_PLAYER_TEMPLATE, "VideoPlayer1", ""), html1.ToHtmlString());
			TestHelper.AssertEqualHtml(string.Format(VIDEO_PLAYER_TEMPLATE, "VideoPlayer2", ""), html2.ToHtmlString());
		}
	}
}
