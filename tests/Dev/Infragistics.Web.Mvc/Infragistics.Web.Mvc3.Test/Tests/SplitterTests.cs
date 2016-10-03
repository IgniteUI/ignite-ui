using Infragistics.Web.Mvc;
using System;
using System.Text;
using System.Collections.Generic;
using System.Linq;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc3.Test.Tests
{
    [TestClass]
    public class SplitterTests
    {
        // {0} - splitter ID
        // {1} - splitter options object
        private const string SPLITTER_TEMPLATE = "<div id=\"{0}\"></div>\r\n<script type=\"text/javascript\">$(function () {{$('#{0}').igSplitter({1});}});</script>";

        // {0} - splitter ID
        private const string SPLITTER_ALL_OPTIONS_TEMPLATE = "<div id=\"{0}\"></div><script type=\"text/javascript\">$(function () {{$('#{0}').igSplitter({{ width: '200px', height: '300px', orientation: 'horizontal', panels: [ {{ size: '150px', min: '30px', max: '180px', collapsed: true, resizable: true }}, {{ size: '150px', collapsible: false }} ] }});}});</script>";

        private SplitterModel SetAllOptionsModel(SplitterModel splitter)
        {
            splitter.ID = "id1";
            splitter.Width = "200px";
            splitter.Height = "300px";
            splitter.Orientation = SplitterOrientation.Horizontal;
            splitter.SplitterPanelSettings = new List<SplitterPanelSettings>
			{
				new SplitterPanelSettings
				{
					Size = "150px",
                    Min = "30px",
                    Max = "180px",
                    Collapsed = true,
                    Resizable = true
				},
				new SplitterPanelSettings
				{
					Size = "150px",
                    Collapsible = false
				}
			};
            return splitter;
        }

        private SplitterWrapper SetAllOptionsWrapper(SplitterWrapper splitter)
        {
            return splitter.ID("id1")
                       .Width("200px")
                       .Height("300px")
                       .Orientation(SplitterOrientation.Horizontal)
                       .SplitterPanelSettings(p => { 
                            p.AddPanel().Size("150px").Min("30px").Max("180px").Collapsed(true).Resizable(true);
                            p.AddPanel().Size("150px").Collapsible(false);
                       });
        }

        [TestMethod()]
        public void SplitterNullIdFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentNullException>(
                () => helper.Infragistics().Splitter(null, new SplitterModel()));
        }

        [TestMethod()]
        public void SplitterEmptyIdFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentException>(
                () => helper.Infragistics().Splitter("", new SplitterModel()));
        }

        [TestMethod()]
        public void SplitterNullModelFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentNullException>(
                () => helper.Infragistics().Splitter("s1", null));
        }

        [TestMethod()]
        public void SplitterModelNoOptions()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = helper.Infragistics().Splitter().Render();

            //Assert
            TestHelper.AssertEqualHtml(string.Format(SPLITTER_TEMPLATE, "Splitter1", ""), html.ToHtmlString());
        }

        [TestMethod()]
        public void SplitterWrapperNoOptions()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = helper.Infragistics().Splitter().Render();

            //Assert
            TestHelper.AssertEqualHtml(string.Format(SPLITTER_TEMPLATE, "Splitter1", ""), html.ToHtmlString());
        }

        [TestMethod()]
        public void SplitterModelAllOptions()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            MvcHtmlString html = helper.Infragistics().Splitter(SetAllOptionsModel(new SplitterModel()));
            TestHelper.AssertEqualHtml(string.Format(SPLITTER_ALL_OPTIONS_TEMPLATE, "id1"), html.ToHtmlString());
        }

        [TestMethod()]
        public void SplitterWrapperAllOptions()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            MvcHtmlString html = SetAllOptionsWrapper(helper.Infragistics().Splitter()).Render();
            TestHelper.AssertEqualHtml(string.Format(SPLITTER_ALL_OPTIONS_TEMPLATE, "id1"), html.ToHtmlString());
        }
    }
}
