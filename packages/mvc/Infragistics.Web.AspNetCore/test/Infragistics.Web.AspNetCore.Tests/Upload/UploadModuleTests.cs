using System;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using Infragistics.Web.Mvc;
using Newtonsoft.Json.Linq;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Upload
{
    /// <summary>The answers of the upload middleware (UploadModuleMiddleware) to igUpload's requests.</summary>
    [Collection(UploadCollection.Name)]
    public class UploadModuleTests
    {
        private static string NewKey()
        {
            return Guid.NewGuid().ToString("N");
        }

        [Fact]
        public async Task AnswersAnUploadInUtf8()
        {
            await using UploadSite site = await UploadSite.StartAsync();
            HttpResponseMessage response = await site.UploadAsync(NewKey(), "utf8-ok", "a.txt", "hello");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            Assert.Equal(Encoding.UTF8.GetBytes("<root></root>"), await response.Content.ReadAsByteArrayAsync());
            Assert.Equal("text/xml; charset=utf-8", response.Content.Headers.ContentType?.ToString());
            Assert.Equal("hello", System.IO.File.ReadAllText(System.IO.Path.Combine(site.Folder, "a.txt")));
        }

        [Fact]
        public async Task AnswersARefusedUploadWithTheErrorAndTheServerMessageInUtf8()
        {
            // IgniteUI/igniteui-jquery#61: the answer was UTF-16, so igUpload never saw <error> and the refused upload looked uploaded.
            const string message = "既にアップロードされています: a.txt";
            UploadProgressManager.Instance.AddStartingUploadEventHandler("utf8-refuse", (sender, args) =>
            {
                args.ServerMessage = message;
                args.Cancel = true;
            });
            await using UploadSite site = await UploadSite.StartAsync();
            HttpResponseMessage response = await site.UploadAsync(NewKey(), "utf8-refuse", "a.txt", "hello");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            byte[] body = await response.Content.ReadAsByteArrayAsync();
            Assert.DoesNotContain((byte)0, body);
            Assert.Matches(new Regex("^<root><error>[0-9]+</error><serverMessage>" + Regex.Escape(message) + "</serverMessage></root>$"),
                Encoding.UTF8.GetString(body));
            Assert.Equal("text/xml; charset=utf-8", response.Content.Headers.ContentType?.ToString());
            Assert.False(System.IO.File.Exists(System.IO.Path.Combine(site.Folder, "a.txt")));
        }

        // IgniteUI/igniteui-jquery#62: the server of these tests refuses synchronous I/O, as Kestrel and IIS do by default.

        [Fact]
        public async Task AnswersTheFileSizeProbeWithoutSynchronousIO()
        {
            await using UploadSite site = await UploadSite.StartAsync();
            string key = NewKey();
            HttpResponseMessage response = await site.UploadAsync(key, "sync-probe", "a.txt", "hello", command: "fileSize");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            // The size of the request, which igUpload then asks the status handler for.
            long size = (long)JObject.Parse(UploadProgressManager.Instance.CommandGetFileSize(key))["fileSize"];
            Assert.True(size > "hello".Length);
        }

        [Fact]
        public async Task AnswersAnUploadOverTheSizeLimitWithoutSynchronousIO()
        {
            await using UploadSite site = await UploadSite.StartAsync(maxFileSize: 100);
            string key = NewKey();
            HttpResponseMessage response = await site.UploadAsync(key, "sync-large", "large.txt", new string('x', 500));

            // An HTML5 upload over the limit is answered with 404, by design; igUpload then asks for its status.
            Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
            JObject status = JObject.Parse(UploadProgressManager.Instance.CommandGetStatus(key));
            Assert.Equal((int)FileError.FileSizeExceeded, (int)status["error"]);
            Assert.False(System.IO.File.Exists(System.IO.Path.Combine(site.Folder, "large.txt")));
        }
    }
}
