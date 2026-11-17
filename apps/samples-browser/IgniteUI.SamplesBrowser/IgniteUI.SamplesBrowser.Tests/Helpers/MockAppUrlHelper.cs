using IgniteUI.SamplesBrowser.Application.Model;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers
{
    class MockAppUrlHelper : AppUrlHelper
    {
        public MockAppUrlHelper(FileSystemHelper fileSystem, ResourceStrings resources)
            : base(fileSystem, resources)
        {
            Config = new MockConfig();
            FileSystem = new MockFileSystemHelper();
        }

        public override string ToAbsoluteUrl(string relativeUrl, bool includeHostname = true, UrlScheme scheme = UrlScheme.Default)
        {
            return relativeUrl;
        }
    }
}
