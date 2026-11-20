using System;
using System.IO;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;
using Infragistics.Web.AspNetCore.Tests.Infrastructure;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Upload
{
    /// <summary>
    /// The upload middleware keeps its settings and the uploads' progress in static state (UploadSettings,
    /// UploadProgressManager.Instance), so its tests run one at a time.
    /// </summary>
    [CollectionDefinition(Name, DisableParallelization = true)]
    public class UploadCollection
    {
        public const string Name = "Upload middleware";
    }

    /// <summary>
    /// An app with the upload middleware, registered as the documentation shows, writing to a new temporary folder,
    /// and igUpload's requests: the HTML5 upload of a file and the status requests.
    /// </summary>
    public sealed class UploadSite : IAsyncDisposable
    {
        public const string ModulePath = "/ig_fua34sf345sdf13sdf3454erdsf2345asd3425df5235d54df345.aspx";

        private UploadSite(TestSite site, string folder)
        {
            Site = site;
            Folder = folder;
        }

        public TestSite Site { get; }

        /// <summary>The upload folder (UploadAppSettings.FileUploadPath), deleted with the site.</summary>
        public string Folder { get; }

        public static async Task<UploadSite> StartAsync(long maxFileSize = 1024 * 1024, Action<UploadAppSettings> settings = null,
            Action<IApplicationBuilder> beforeUpload = null, Action<IApplicationBuilder> registration = null, string contentRoot = null)
        {
            string folder = Path.Combine(Path.GetTempPath(), "ig-upload-tests", Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(folder);
            TestSite site = await TestSite.StartAsync(
                app =>
                {
                    beforeUpload?.Invoke(app);
                    app.UseUploadModuleMiddleware();
                    if (registration != null)
                        registration(app);
                    else
                        app.UseUploadHandlerMiddleware();
                },
                services => services.Configure<UploadAppSettings>(s =>
                {
                    s.FileUploadPath = folder;
                    s.maxFileSizeLimit = maxFileSize.ToString();
                    settings?.Invoke(s);
                }),
                contentRoot);
            return new UploadSite(site, folder);
        }

        /// <summary>A multipart body with one file, as a browser's FormData sends it.</summary>
        public static HttpContent File(string fileName, string text)
        {
            string boundary = "----igUploadTest" + Guid.NewGuid().ToString("N");
            byte[] head = Encoding.UTF8.GetBytes("--" + boundary + "\r\n"
                + "Content-Disposition: form-data; name=\"" + fileName + "\"; filename=\"" + fileName + "\"\r\n"
                + "Content-Type: text/plain\r\n\r\n");
            byte[] tail = Encoding.UTF8.GetBytes("\r\n--" + boundary + "--\r\n");
            byte[] content = Encoding.UTF8.GetBytes(text);
            var body = new MemoryStream();
            body.Write(head);
            body.Write(content);
            body.Write(tail);
            var result = new ByteArrayContent(body.ToArray());
            // Unquoted, as browsers send it: the middleware reads the boundary from the header as it is.
            result.Headers.TryAddWithoutValidation("Content-Type", "multipart/form-data; boundary=" + boundary);
            return result;
        }

        /// <summary>igUpload's HTML5 upload of a file (multiple=true) for a control, to the module's path in the site's root or another folder.</summary>
        public Task<HttpResponseMessage> UploadAsync(string key, string controlId, string fileName, string text, string command = null, string modulePath = ModulePath)
        {
            string url = modulePath + "?key=" + key + "&cid=" + controlId + "&multiple=true" + (command != null ? "&command=" + command : "");
            return Site.CreateClient().PostAsync(url, File(fileName, text));
        }

        public async ValueTask DisposeAsync()
        {
            await Site.DisposeAsync();
            try
            {
                Directory.Delete(Folder, true);
            }
            catch (IOException)
            {
            }
        }
    }
}
