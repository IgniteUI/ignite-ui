using IgniteUI.SamplesBrowser.Application.Model;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Web;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers
{
    class MockConfig: Config
    {
        protected override string GetAppSetting(string key, bool checkNull = true)
        {
            return "true";
        }

        protected override bool GetBoolAppSetting(string key, bool checkNull = true)
        {
            bool value = true;

            switch (key)
            {
                case "DisableJsFiddle":
                    value = false;
                    break;
                default:
                    break;
            }

            return value;
        }

        public override HttpContextBase GetHttpContext()
        {
            // Mocking Browser Capabilities
            HttpBrowserCapabilities capabilities = new MockHttpBrowserCapabilities();
   
            // Mocking HttpRequest
            HttpRequest request = new HttpRequest("", "http://www.infragistics.com", "");
            request.Browser = capabilities;


            // Mocking HttpContext
            HttpContext ctx = new HttpContext(
                request,
                new HttpResponse(new StringWriter())
            );

            return new HttpContextWrapper(ctx);
        }
    }

    // Mocking Browser Capabilities
    public class MockHttpBrowserCapabilities : HttpBrowserCapabilities
    {
        public override bool IsMobileDevice
        {
            get
            {
                return true;
            }
        }
    }
}
