using System;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Newtonsoft.Json.Linq;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Upload
{
    /// <summary>The handler of igUpload's status requests (UseUploadHandlerMiddleware, IgniteUI/igniteui-jquery#63).</summary>
    [Collection(UploadCollection.Name)]
    public class UploadStatusHandlerTests
    {
        /// <summary>The handler, registered with <paramref name="register"/>, followed by middleware that answers "next".</summary>
        private static Task<UploadSite> StartAsync(Action<IApplicationBuilder> register, long maxFileSize = 1024 * 1024)
        {
            return UploadSite.StartAsync(maxFileSize, registration: app =>
            {
                register(app);
                app.Run(context => context.Response.WriteAsync("next"));
            });
        }

        private static async Task AssertStatusAnswerAsync(HttpResponseMessage response)
        {
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            Assert.Equal("application/json", response.Content.Headers.ContentType?.MediaType);
            // Only the handler's answer: the next middleware did not run after it.
            JObject status = JObject.Parse(await response.Content.ReadAsStringAsync());
            Assert.Equal((int)FileError.KeyFileNotFound, (int)status["error"]);
        }

        /// <summary>The path of a URL relative to a page, as the browser resolves it: igUpload's default URLs are relative.</summary>
        private static string FromPage(string page, string relativeUrl)
        {
            return new Uri(new Uri("http://localhost" + page), relativeUrl).PathAndQuery;
        }

        [Fact]
        public async Task AnswersStatusRequestsForItsFileNameOnly()
        {
            await using UploadSite site = await StartAsync(app => app.UseUploadHandlerMiddleware());
            HttpClient client = site.Site.CreateClient();

            await AssertStatusAnswerAsync(await client.GetAsync("/IGUploadStatusHandler.ashx?key=unknown&command=status"));

            // Any other request goes on, also one that happens to have key and command parameters.
            Assert.Equal("next", await client.GetStringAsync("/grid/overview?key=unknown&command=status"));
            Assert.Equal("next", await client.GetStringAsync("/IGUploadStatusHandler.ashx"));
            Assert.Equal("next", await client.GetStringAsync("/Home/MyIGUploadStatusHandler.ashx?key=unknown&command=status"));
            Assert.Equal("next", await client.GetStringAsync("/IGUploadStatusHandler.ashx/more?key=unknown&command=status"));
        }

        [Theory]
        [InlineData("/Home/Upload")]
        [InlineData("/Areas/Admin/Files/Upload")]
        [InlineData("/upload.html")]
        public async Task AnswersStatusRequestsOfAPageInAnyFolder(string page)
        {
            await using UploadSite site = await StartAsync(app => app.UseUploadHandlerMiddleware());
            HttpClient client = site.Site.CreateClient();

            // igUpload's default progress URL, relative to the page: /Home/IGUploadStatusHandler.ashx for /Home/Upload.
            await AssertStatusAnswerAsync(await client.GetAsync(FromPage(page, "IGUploadStatusHandler.ashx?key=unknown&command=status")));
            await AssertStatusAnswerAsync(await client.GetAsync(FromPage(page, "igUploadStatusHandler.ASHX?key=unknown&command=status")));
        }

        [Fact]
        public async Task AnswersStatusRequestsForAGivenPath()
        {
            await using UploadSite site = await StartAsync(app => app.UseUploadHandlerMiddleware("/upload/status"));
            HttpClient client = site.Site.CreateClient();

            await AssertStatusAnswerAsync(await client.GetAsync("/upload/status?key=unknown&command=status"));
            Assert.Equal("next", await client.GetStringAsync("/IGUploadStatusHandler.ashx?key=unknown&command=status"));
        }

        [Fact]
        public async Task AnswersStatusRequestsInABranchMappedToItsPath()
        {
            await using UploadSite site = await StartAsync(app =>
                app.Map("/IGUploadStatusHandler.ashx", branch => branch.UseUploadHandlerMiddleware()));
            HttpClient client = site.Site.CreateClient();

            await AssertStatusAnswerAsync(await client.GetAsync("/IGUploadStatusHandler.ashx?key=unknown&command=status"));
        }

        [Fact]
        public async Task ReportsTheProgressOfAnUpload()
        {
            await using UploadSite site = await StartAsync(app => app.UseUploadHandlerMiddleware());
            string key = Guid.NewGuid().ToString("N");
            Assert.Equal(HttpStatusCode.OK, (await site.UploadAsync(key, "status-progress", "a.txt", "hello")).StatusCode);

            JObject status = JObject.Parse(await site.Site.CreateClient().GetStringAsync("/IGUploadStatusHandler.ashx?key=" + key + "&command=status"));
            Assert.Equal((int)FileError.None, (int)status["error"]);
            Assert.Equal(5, (int)status["bytesUploaded"]);
        }

        [Fact]
        public async Task ReportsTheProgressAndTheErrorsOfAnUploadFromAPageInAFolder()
        {
            // igUpload on a page at /Home/Upload with its default URLs, which are relative to the page.
            const string page = "/Home/Upload";
            await using UploadSite site = await StartAsync(app => app.UseUploadHandlerMiddleware(), maxFileSize: 1000);
            HttpClient client = site.Site.CreateClient();
            string modulePath = FromPage(page, UploadSite.ModulePath.TrimStart('/'));

            string key = Guid.NewGuid().ToString("N");
            Assert.Equal(HttpStatusCode.OK, (await site.UploadAsync(key, "status-folder", "a.txt", "hello", modulePath: modulePath)).StatusCode);
            JObject status = JObject.Parse(await client.GetStringAsync(FromPage(page, "IGUploadStatusHandler.ashx?key=" + key + "&command=status")));
            Assert.Equal((int)FileError.None, (int)status["error"]);
            Assert.Equal(5, (int)status["bytesUploaded"]);

            // A file over the size limit: the upload's answer has no message, so igUpload asks the status for the error.
            string tooLarge = Guid.NewGuid().ToString("N");
            await site.UploadAsync(tooLarge, "status-folder", "large.txt", new string('x', 5000), modulePath: modulePath);
            status = JObject.Parse(await client.GetStringAsync(FromPage(page, "IGUploadStatusHandler.ashx?key=" + tooLarge + "&command=status")));
            Assert.Equal((int)FileError.FileSizeExceeded, (int)status["error"]);

            // Cancel: answered by the handler (empty), not by the next middleware.
            HttpResponseMessage cancel = await client.GetAsync(FromPage(page, "IGUploadStatusHandler.ashx?key=" + key + "&command=cancel"));
            Assert.Equal("application/json", cancel.Content.Headers.ContentType?.MediaType);
            Assert.Equal("", await cancel.Content.ReadAsStringAsync());
        }
    }
}
