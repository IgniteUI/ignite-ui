using System;
using System.IO;
using System.Net;
using System.Threading.Tasks;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Upload
{
    /// <summary>Where the upload middleware writes the files (UploadAppSettings.FileUploadPath, IgniteUI/igniteui-jquery#64).</summary>
    [Collection(UploadCollection.Name)]
    public class UploadFolderTests
    {
        [Theory]
        [InlineData(null, "Uploads")] // the default, ~/Uploads
        [InlineData("~/Uploads", "Uploads")]
        [InlineData("files/in", "files/in")]
        public async Task ResolvesARelativeFolderAgainstTheContentRoot(string configured, string expected)
        {
            // The content root is not the current directory, as for a service or `dotnet path/to/app.dll`.
            string contentRoot = Path.Combine(Path.GetTempPath(), "ig-upload-tests", Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(contentRoot);
            Assert.NotEqual(Path.GetFullPath(contentRoot), Path.GetFullPath(Directory.GetCurrentDirectory()));
            try
            {
                await using (UploadSite site = await UploadSite.StartAsync(settings: s => s.FileUploadPath = configured, contentRoot: contentRoot))
                {
                    Assert.Equal(HttpStatusCode.OK, (await site.UploadAsync(Guid.NewGuid().ToString("N"), "folder-relative", "a.txt", "hello")).StatusCode);
                }

                Assert.Equal("hello", File.ReadAllText(Path.Combine(contentRoot, expected, "a.txt")));
                Assert.False(File.Exists(Path.Combine(Directory.GetCurrentDirectory(), expected, "a.txt")));
            }
            finally
            {
                Directory.Delete(contentRoot, true);
            }
        }

        [Fact]
        public async Task KeepsAnAbsoluteFolder()
        {
            string contentRoot = Path.Combine(Path.GetTempPath(), "ig-upload-tests", Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(contentRoot);
            try
            {
                await using UploadSite site = await UploadSite.StartAsync(contentRoot: contentRoot);
                Assert.Equal(HttpStatusCode.OK, (await site.UploadAsync(Guid.NewGuid().ToString("N"), "folder-absolute", "a.txt", "hello")).StatusCode);

                Assert.Equal("hello", File.ReadAllText(Path.Combine(site.Folder, "a.txt")));
                Assert.Empty(Directory.GetFileSystemEntries(contentRoot));
            }
            finally
            {
                Directory.Delete(contentRoot, true);
            }
        }
    }
}
