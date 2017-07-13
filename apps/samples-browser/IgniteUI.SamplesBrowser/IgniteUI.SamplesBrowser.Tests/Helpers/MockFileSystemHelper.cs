using IgniteUI.SamplesBrowser.Application.Model;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers
{
    public class MockFileSystemHelper : FileSystemHelper
    {
        private string TestFilesRootDelta = "TestFiles";

        protected override string MapPath(string relativePath)
        {
            string currentAssemblyDirectoryName = Path.GetDirectoryName(
                Assembly.GetExecutingAssembly().Location
            );

            relativePath = relativePath.Replace("~/", "").Replace("/", "\\");

            string result = string.Join("\\", new string[] { currentAssemblyDirectoryName, TestFilesRootDelta, relativePath });

            return result;
        }

        public MockFileSystemHelper()
            : base(new MockConfig())
        {

        }

    }
}
