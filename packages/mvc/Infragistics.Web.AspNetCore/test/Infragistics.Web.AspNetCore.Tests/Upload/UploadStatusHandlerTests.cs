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
    /// <summary>The handler of igUpload's status requests (UseUploadHandlerMiddleware, #63).</summary>
    [Collection(UploadCollection.Name)]
    public class UploadStatusHandlerTests
    {
        /// <summary>The handler, registered with <paramref name="register"/>, followed by middleware that answers "next".</summary>
        private static Task<UploadSite> StartAsync(Action<IApplicationBuilder> register)
        {
            return UploadSite.StartAsync(registration: app =>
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

        [Fact]
        public async Task AnswersStatusRequestsForItsPathOnly()
        {
            await using UploadSite site = await StartAsync(app => app.UseUploadHandlerMiddleware());
            HttpClient client = site.Site.CreateClient();

            await AssertStatusAnswerAsync(await client.GetAsync("/IGUploadStatusHandler.ashx?key=unknown&command=status"));

            // Any other request goes on, also one that happens to have key and command parameters.
            Assert.Equal("next", await client.GetStringAsync("/grid/overview?key=unknown&command=status"));
            Assert.Equal("next", await client.GetStringAsync("/IGUploadStatusHandler.ashx"));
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
    }
}
