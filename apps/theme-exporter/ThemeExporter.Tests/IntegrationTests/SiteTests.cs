using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using Infragistics.ThemeExporter.Tests.Fixtures;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ThemeExporter.Tests.IntegrationTests
{
    /// <summary>
    /// The running app: the pages, the starter downloads, a customized theme's preview and downloads, the upload, both
    /// languages, the security headers, the antiforgery check, and that no request reads a file outside the product.
    /// Nothing is kept between requests: each test posts what the page would, with the antiforgery token of a page's form
    /// (the client keeps its cookie).
    /// </summary>
    [TestClass]
    public class SiteTests
    {
        private const string Base = "/bootstrap-theme-generator/";
        private static ThemeExporterFactory _factory;

        [ClassInitialize]
        public static void Start(TestContext context)
        {
            _factory = new ThemeExporterFactory();
        }

        [ClassCleanup]
        public static void Stop()
        {
            _factory.Dispose();
        }

        private const string TokenField = "__RequestVerificationToken";

        /// <summary>The antiforgery token of a page's forms.</summary>
        private static string Token(string page)
        {
            Match match = Regex.Match(page, "<input name=\"" + TokenField + "\" type=\"hidden\" value=\"([^\"]+)\"");
            Assert.IsTrue(match.Success, "the page's forms carry the antiforgery token");
            return match.Groups[1].Value;
        }

        /// <summary>Opens the upload page, as a visitor does before posting, and returns its token; the client keeps its cookie.</summary>
        private static async Task<string> TokenAsync(HttpClient client)
        {
            return Token(await client.GetStringAsync(Base + "theme/upload"));
        }

        private static FormUrlEncodedContent Form(string token, params (string Name, string Value)[] fields)
        {
            return new FormUrlEncodedContent(fields.Select(f => new KeyValuePair<string, string>(f.Name, f.Value)).Prepend(new KeyValuePair<string, string>(TokenField, token)));
        }

        private static string Hidden(string page, string name)
        {
            Match match = Regex.Match(page, "<input type=\"hidden\" name=\"" + name + "\" value=\"([^\"]*)\"");
            return match.Success ? WebUtility.HtmlDecode(match.Groups[1].Value) : null;
        }

        private static string InputValue(string page, string variable)
        {
            Match match = Regex.Match(page, "data-name=\"" + Regex.Escape(variable) + "\" value=\"([^\"]*)\"");
            return match.Success ? WebUtility.HtmlDecode(match.Groups[1].Value) : null;
        }

        private static Dictionary<string, string> TextEntries(byte[] zip)
        {
            using var archive = new ZipArchive(new MemoryStream(zip));
            return archive.Entries.Where(e => e.FullName.EndsWith(".less", StringComparison.Ordinal) || e.FullName.EndsWith(".css", StringComparison.Ordinal))
                .ToDictionary(e => e.FullName, e => new StreamReader(e.Open()).ReadToEnd());
        }

        private static MultipartFormDataContent Upload(string token, string mode, string fileName, string content)
        {
            var form = new MultipartFormDataContent();
            form.Add(new StringContent(token), TokenField);
            form.Add(new StringContent(mode), "mode");
            var file = new ByteArrayContent(Encoding.UTF8.GetBytes(content));
            file.Headers.ContentType = new MediaTypeHeaderValue("application/octet-stream");
            form.Add(file, "file", fileName);
            return form;
        }

        [TestMethod]
        public async Task ThePagesAnswer()
        {
            using HttpClient client = _factory.Client();
            foreach (string path in new[] { "", "default/", "superhero/", "flatly", "yeti/", "Help", "theme/upload", "theme/customize?theme=flatly", "theme/widgets?theme=yeti", "theme/error" })
            {
                HttpResponseMessage response = await client.GetAsync(Base + path);
                Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, path);
                Assert.AreEqual("text/html", response.Content.Headers.ContentType.MediaType, path);
            }
        }

        [TestMethod]
        public async Task TheStartPageShowsTheSelectedTheme()
        {
            using HttpClient client = _factory.Client();
            string page = await client.GetStringAsync(Base + "superhero/");

            StringAssert.Contains(page, "<h3 class=\"pageTitle\" id=\"themeNameHeader\">superhero</h3>");
            StringAssert.Contains(page, "<a class=\"thumbnail active\" href=\"/bootstrap-theme-generator/superhero/\" data-theme=\"superhero\">");
            StringAssert.Contains(page, "href=\"/bootstrap-theme-generator/theme/download?theme=superhero&amp;kind=theme\"");
            StringAssert.Contains(page, "src=\"/bootstrap-theme-generator/theme/widgets?theme=superhero\"");
            StringAssert.Contains(page, "<link href=\"/bootstrap-theme-generator/_samples-browser/css/all.css\" rel=\"stylesheet\" />");
            StringAssert.Contains(page, "<title>Superhero - ");
        }

        [TestMethod]
        public async Task TheStarterDownloadsAreTheProducts()
        {
            using HttpClient client = _factory.Client();
            HttpResponseMessage css = await client.GetAsync(Base + "theme/download?theme=yeti&kind=css");
            Assert.AreEqual("text/css", css.Content.Headers.ContentType.MediaType);
            Assert.AreEqual("infragistics.theme.yeti.css", css.Content.Headers.ContentDisposition.FileName);
            CollectionAssert.AreEqual(File.ReadAllBytes(Path.Combine(Product.Themes.ThemeFolder("yeti"), "infragistics.theme.css")), await css.Content.ReadAsByteArrayAsync());

            HttpResponseMessage zip = await client.GetAsync(Base + "theme/download?theme=flatly&kind=theme");
            Assert.AreEqual("application/zip", zip.Content.Headers.ContentType.MediaType);
            Assert.AreEqual("infragistics.theme.flatly.zip", zip.Content.Headers.ContentDisposition.FileName);
            Assert.IsTrue(TextEntries(await zip.Content.ReadAsByteArrayAsync()).ContainsKey("variables.less"));

            HttpResponseMessage less = await client.GetAsync(Base + "theme/download?theme=default&kind=less");
            Assert.AreEqual("infragistics.LESS.default.zip", less.Content.Headers.ContentDisposition.FileName);
        }

        /// <summary>IgniteUI/igniteui-jquery#81: a download names a theme and a kind, never a file.</summary>
        [TestMethod]
        public async Task NoRequestReadsAFileOutsideTheProduct()
        {
            using HttpClient client = _factory.Client();
            foreach (string query in new[] { "theme=..%2F..%2F..%2Fappsettings&kind=css", "theme=custom&kind=css", "theme=yeti&kind=..%2Fweb.config", "theme=yeti&kind=exe", "fileLocation=~/appsettings.json" })
                Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync(Base + "theme/download?" + query)).StatusCode, query);

            foreach (string path in new[] { "igniteui/../appsettings.json", "igniteui/..%2F..%2Fpackage.json", "_samples-browser/appsettings.json", "appsettings.json", "Program.cs" })
                Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync(Base + path)).StatusCode, path);
        }

        [TestMethod]
        public async Task TheCustomizePageShowsTheThemesVariables()
        {
            using HttpClient client = _factory.Client();
            string page = await client.GetStringAsync(Base + "theme/customize?theme=flatly");

            Assert.AreEqual("#2c3e50", InputValue(page, "@brand-primary").ToLowerInvariant(), "flatly's brand color");
            Assert.IsTrue(Regex.Matches(page, "data-name=\"@").Count > 300, "every variable");
            StringAssert.Contains(page, "data-section=\"Colors\" data-description=\"Gray and brand colors for use across Bootstrap.\"");
            Assert.AreEqual("flatly", Hidden(page, "theme"));
        }

        /// <summary>IgniteUI/ignite-ui#2236: the customized colors reach the preview and the downloads.</summary>
        [TestMethod]
        public async Task ACustomizedColorReachesThePreviewAndTheDownloads()
        {
            using HttpClient client = _factory.Client();
            string token = await TokenAsync(client);
            const string variables = "//== Colors\r\n//## Mine\r\n@brand-primary: #ff00aa;\r\n";

            string preview = await (await client.PostAsync(Base + "theme/preview", Form(token, ("theme", "default"), ("lessContent", variables), ("originalContent", "")))).Content.ReadAsStringAsync();
            StringAssert.Contains(preview, "id=\"previewForm\"");
            StringAssert.Contains(Hidden(preview, "lessContent"), "@brand-primary: #ff00aa;");

            string frame = await (await client.PostAsync(Base + "theme/widgets", Form(token, ("theme", "default"), ("lessContent", variables)))).Content.ReadAsStringAsync();
            Match data = Regex.Match(frame, "<link href=\"data:text/css;base64,([^\"]+)\" rel=\"stylesheet\" />");
            Assert.IsTrue(data.Success, "the compiled theme, as a data URL");
            string css = Encoding.UTF8.GetString(Convert.FromBase64String(WebUtility.HtmlDecode(data.Groups[1].Value)));
            StringAssert.Contains(css, "#ff00aa");
            StringAssert.Contains(css, "url('/bootstrap-theme-generator/igniteui/css/themes/bootstrap3/default/images/");

            HttpResponseMessage download = await client.PostAsync(Base + "theme/download", Form(token, ("theme", "default"), ("lessContent", variables), ("kind", "theme")));
            Assert.AreEqual("infragistics.theme.default.zip", download.Content.Headers.ContentDisposition.FileName);
            Dictionary<string, string> entries = TextEntries(await download.Content.ReadAsByteArrayAsync());
            StringAssert.Contains(entries["variables.less"], "@brand-primary: #ff00aa;");
            StringAssert.Contains(entries["variables.less"], "@brand-success:", "the theme's other variables are there too");
            StringAssert.Contains(entries["infragistics.theme.css"], "#ff00aa");

            string again = await (await client.PostAsync(Base + "theme/customize", Form(token, ("theme", "default"), ("lessContent", Hidden(preview, "lessContent")), ("originalContent", "")))).Content.ReadAsStringAsync();
            Assert.AreEqual("#ff00aa", InputValue(again, "@brand-primary"), "back to customizing keeps the value");
        }

        [TestMethod]
        public async Task VariablesThatAreMoreThanDataAreRefused()
        {
            using HttpClient client = _factory.Client();
            string token = await TokenAsync(client);
            string page = await (await client.PostAsync(Base + "theme/preview",
                Form(token, ("theme", "default"), ("lessContent", "@brand-primary: red} @import \"../../appsettings.json\"; .x{;\r\n"), ("originalContent", "")))).Content.ReadAsStringAsync();
            StringAssert.Contains(page, "id=\"errorMessage\">These variables can&#x27;t be used: @brand-primary");

            HttpResponseMessage download = await client.PostAsync(Base + "theme/download", Form(token, ("theme", "default"), ("lessContent", "@body-bg: data-uri('../../../appsettings.json');"), ("kind", "css")));
            Assert.AreEqual("text/html", download.Content.Headers.ContentType.MediaType);
            StringAssert.Contains(await download.Content.ReadAsStringAsync(), "These variables can&#x27;t be used: @body-bg");

            string frame = await (await client.PostAsync(Base + "theme/widgets", Form(token, ("theme", "default"), ("lessContent", "@brand-primary: lighten(@nothing, 5%);")))).Content.ReadAsStringAsync();
            StringAssert.Contains(frame, "id=\"errorMessage\">The theme could not be compiled with these variables:");
        }

        [TestMethod]
        public async Task AnUploadedFileCanBeDownloadedRightAway()
        {
            using HttpClient client = _factory.Client();
            string token = await TokenAsync(client);
            HttpResponseMessage response = await client.PostAsync(Base + "theme/upload", Upload(token, "finish", "my-theme.less", "// Mine\n@brand-primary: #00aa55;\n"));
            string page = await response.Content.ReadAsStringAsync();

            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
            Assert.AreEqual("custom", Hidden(page, "theme"));
            StringAssert.Contains(Hidden(page, "lessContent"), "@brand-primary: #00aa55;");
            StringAssert.Contains(page, "data-download-kind=\"css\"");

            HttpResponseMessage css = await client.PostAsync(Base + "theme/download", Form(token, ("theme", "custom"), ("lessContent", Hidden(page, "lessContent")), ("kind", "css")));
            Assert.AreEqual("infragistics.theme.custom.css", css.Content.Headers.ContentDisposition.FileName);
            StringAssert.Contains(await css.Content.ReadAsStringAsync(), "#00aa55");
        }

        /// <summary>IgniteUI/ignite-ui#2236: "Reset to defaults" after an upload goes back to the uploaded variables.</summary>
        [TestMethod]
        public async Task AnUploadedFileCanBeCustomizedAndReset()
        {
            using HttpClient client = _factory.Client();
            string token = await TokenAsync(client);
            string page = await (await client.PostAsync(Base + "theme/upload", Upload(token, "customize", "variables.less", "@brand-primary: #00aa55;\n@body-bg: #fdfdfd;\n"))).Content.ReadAsStringAsync();

            Assert.AreEqual("#00aa55", InputValue(page, "@brand-primary"));
            Assert.AreEqual("#5cb85c", InputValue(page, "@brand-success"), "the default theme's other variables");
            Assert.AreEqual("custom", Hidden(page, "theme"));
            string original = Hidden(page, "originalContent");
            StringAssert.Contains(original, "@body-bg: #fdfdfd;");

            // Reset to defaults: the page posts the original variables back.
            string reset = await (await client.PostAsync(Base + "theme/customize", Form(token, ("theme", "custom"), ("lessContent", original), ("originalContent", original)))).Content.ReadAsStringAsync();
            Assert.AreEqual("#00aa55", InputValue(reset, "@brand-primary"));
            Assert.IsFalse(reset.Contains("id=\"errorMessage\"", StringComparison.Ordinal));
        }

        [TestMethod]
        public async Task OnlyLessFilesOfAReasonableSizeAreTaken()
        {
            using HttpClient client = _factory.Client();
            string token = await TokenAsync(client);
            string page = await (await client.PostAsync(Base + "theme/upload", Upload(token, "finish", "variables.css", "@brand-primary: #00aa55;"))).Content.ReadAsStringAsync();
            StringAssert.Contains(page, "You must upload a LESS which has the .less file extension.");

            page = await (await client.PostAsync(Base + "theme/upload", Upload(token, "finish", "big.less", "@brand-primary: #00aa55;\n" + new string(' ', 300 * 1024)))).Content.ReadAsStringAsync();
            StringAssert.Contains(page, "The file is too large");

            page = await (await client.PostAsync(Base + "theme/upload", Upload(token, "finish", "empty.less", "// nothing here\n"))).Content.ReadAsStringAsync();
            StringAssert.Contains(page, "There was an error while processing the file.");

            page = await (await client.PostAsync(Base + "theme/upload", new MultipartFormDataContent { { new StringContent(token), TokenField }, { new StringContent("finish"), "mode" } })).Content.ReadAsStringAsync();
            StringAssert.Contains(page, "Choose a .less file to upload.");
        }

        [TestMethod]
        public async Task TheJapaneseSite()
        {
            using HttpClient client = _factory.Client(japanese: true);
            string page = await client.GetStringAsync(Base);
            StringAssert.Contains(page, "<html class=\"no-js\" lang=\"ja\">");
            StringAssert.Contains(page, "テーマ");

            string frame = await client.GetStringAsync(Base + "theme/widgets?theme=default");
            StringAssert.Contains(frame, "infragistics.ui.regional-ja.js");

            // The product's Japanese client files.
            byte[] script = await client.GetByteArrayAsync(Base + "igniteui/js/infragistics.core.js");
            CollectionAssert.AreEqual(File.ReadAllBytes(Path.Combine(Product.Themes.ClientFiles("ja"), "js", "infragistics.core.js")), script);
            using HttpClient english = _factory.Client();
            CollectionAssert.AreEqual(File.ReadAllBytes(Path.Combine(Product.Themes.ClientFiles("en"), "js", "infragistics.core.js")), await english.GetByteArrayAsync(Base + "igniteui/js/infragistics.core.js"));
        }

        [TestMethod]
        public async Task ThePagesCannotBeFramedByOtherSites()
        {
            using HttpClient client = _factory.Client();
            HttpResponseMessage response = await client.GetAsync(Base);
            Assert.AreEqual("SAMEORIGIN", response.Headers.GetValues("X-Frame-Options").Single());
            Assert.AreEqual("frame-ancestors 'self'", response.Headers.GetValues("Content-Security-Policy").Single());
            Assert.AreEqual("nosniff", response.Headers.GetValues("X-Content-Type-Options").Single());
            Assert.IsFalse(response.Headers.Contains("Set-Cookie"), "the start page has no form, so it sets no antiforgery cookie");
        }

        [TestMethod]
        public async Task APostWithoutTheAntiforgeryTokenIsRefused()
        {
            using HttpClient client = _factory.Client();
            var fields = new Dictionary<string, string> { ["theme"] = "default", ["lessContent"] = "", ["originalContent"] = "", ["kind"] = "css" };
            foreach (string action in new[] { "theme/widgets", "theme/customize", "theme/preview", "theme/download" })
                Assert.AreEqual(HttpStatusCode.BadRequest, (await client.PostAsync(Base + action, new FormUrlEncodedContent(fields))).StatusCode, action);
            Assert.AreEqual(HttpStatusCode.BadRequest,
                (await client.PostAsync(Base + "theme/upload", new MultipartFormDataContent { { new StringContent("finish"), "mode" } })).StatusCode, "theme/upload");

            // The token of a page another visitor opened: this client has not its cookie.
            string othersToken;
            using (HttpClient other = _factory.Client())
                othersToken = await TokenAsync(other);
            HttpResponseMessage response = await client.PostAsync(Base + "theme/download", new FormUrlEncodedContent(fields.Append(new KeyValuePair<string, string>(TokenField, othersToken))));
            Assert.AreEqual(HttpStatusCode.BadRequest, response.StatusCode, "a token without its cookie");
        }

        /// <summary>
        /// ASP.NET Core makes a page with a token "no-store", and Back from the preview then loses the visitor's variables:
        /// Firefox doesn't restore the fields, and browsers ask to resubmit the form of a page that answered a post.
        /// </summary>
        [TestMethod]
        public async Task ThePagesWithFormsCanBeRestoredByBack()
        {
            using HttpClient client = _factory.Client();
            string token = await TokenAsync(client);
            const string Less = "@brand-primary: #00aa55;";
            var pages = new Dictionary<string, HttpResponseMessage>
            {
                ["upload"] = await client.GetAsync(Base + "theme/upload"),
                ["customize"] = await client.GetAsync(Base + "theme/customize?theme=default"),
                ["preview"] = await client.PostAsync(Base + "theme/preview", Form(token, ("theme", "default"), ("lessContent", Less))),
                ["back to customize"] = await client.PostAsync(Base + "theme/customize", Form(token, ("theme", "default"), ("lessContent", Less))),
                ["an uploaded file customized"] = await client.PostAsync(Base + "theme/upload", Upload(token, "customize", "variables.less", Less)),
            };
            foreach ((string page, HttpResponseMessage response) in pages)
            {
                Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, page);
                Token(await response.Content.ReadAsStringAsync());
                CacheControlHeaderValue cache = response.Headers.CacheControl;
                Assert.IsFalse(cache.NoStore, page + ": no-store");
                Assert.IsTrue(cache.Private && cache.NoCache, page + ": the token stays out of shared caches");
            }
        }

        [TestMethod]
        public async Task ThePagesWithFormsSetOnlyTheAntiforgeryCookie()
        {
            foreach (string page in new[] { "theme/upload", "theme/customize?theme=default" })
            {
                using HttpClient client = _factory.Client();
                HttpResponseMessage response = await client.GetAsync(Base + page);
                string cookie = response.Headers.GetValues("Set-Cookie").Single();
                StringAssert.StartsWith(cookie, ".AspNetCore.Antiforgery.", page);
                StringAssert.Contains(cookie.ToLowerInvariant(), "httponly", page);
                StringAssert.Contains(cookie.ToLowerInvariant(), "samesite=strict", page);
                Token(await response.Content.ReadAsStringAsync());
            }
        }
    }
}
