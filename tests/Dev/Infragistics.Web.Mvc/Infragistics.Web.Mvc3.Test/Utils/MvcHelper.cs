using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web.Mvc;
using Moq;
using System.Collections;
using System.Web;

namespace Infragistics.Web.Mvc3.Test
{
	public static class MvcHelper
	{
		public static HtmlHelper<object> GetHtmlHelper()
		{
			return GetHtmlHelper(new ViewDataDictionary<object>());
		}

		public static HtmlHelper<TModel> GetHtmlHelper<TModel>(ViewDataDictionary<TModel> viewData)
		{
			Mock<ViewContext> mockViewContext = new Mock<ViewContext>() { CallBase = true };
			mockViewContext.Setup(c => c.ViewData).Returns(viewData);
			mockViewContext.Setup(c => c.HttpContext.Request).Returns(new Mock<HttpRequestBase>().Object);
			mockViewContext.Setup(c => c.HttpContext.Items).Returns(new Hashtable());
			IViewDataContainer container = GetViewDataContainer(viewData);
			return new HtmlHelper<TModel>(mockViewContext.Object, container);
		}

		public static IViewDataContainer GetViewDataContainer(ViewDataDictionary viewData)
		{
			Mock<IViewDataContainer> mockContainer = new Mock<IViewDataContainer>();
			mockContainer.Setup(c => c.ViewData).Returns(viewData);
			return mockContainer.Object;
		}
	}
}
