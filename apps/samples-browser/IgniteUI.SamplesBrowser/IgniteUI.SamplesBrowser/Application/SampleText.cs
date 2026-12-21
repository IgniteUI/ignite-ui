using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Net.Http.Headers;

namespace IgniteUI.SamplesBrowser.Application
{
    /// <summary>
    /// The $$(key) strings (SampleStrings) in what the site sends besides the sample pages: the text answers of the
    /// samples' controllers (/aspnet) and of igUpload, the scripts of js/ and the samples' own scripts, and the files
    /// the export samples build.
    /// The MVC 5 build had written them into those source files for each language.
    /// </summary>
    public static class SampleText
    {
        private const string TokenStart = "$$(";

        /// <summary>
        /// The text with the strings of the current request's control (/aspnet/{controller}/…), for text that a
        /// controller writes into a file. Text answers are localized by <see cref="UseSampleText"/>.
        /// </summary>
        public static string Localize(string text)
        {
            HttpContext context = SamplesBrowserContext.Current;
            return context == null ? text : SampleStrings.Replace(text, ForRequestControl(context));
        }

        /// <summary>Replaces the $$(key) strings in the branch's successful text answers (HTML, JSON, XML, JavaScript).</summary>
        public static IApplicationBuilder UseSampleText(this IApplicationBuilder app, Func<HttpContext, IDictionary<string, string>> strings)
        {
            return app.Use(async (context, next) =>
            {
                Stream original = context.Response.Body;
                using var buffer = new MemoryStream();
                context.Response.Body = buffer;
                try
                {
                    await next(context);
                }
                finally
                {
                    context.Response.Body = original;
                }

                byte[] answer = buffer.ToArray();
                if (answer.Length > 0 && IsUtf8Text(context.Response))
                {
                    string text = Encoding.UTF8.GetString(answer);
                    if (text.Contains(TokenStart, StringComparison.Ordinal))
                    {
                        string localized = SampleStrings.Replace(text, strings(context));
                        if (!ReferenceEquals(localized, text))
                        {
                            answer = Encoding.UTF8.GetBytes(localized);
                            if (context.Response.ContentLength != null)
                                context.Response.ContentLength = answer.Length;
                        }
                    }
                }
                // An answer without a body (304 for a script the browser has, 204) must not be written to at all:
                // Kestrel refuses even an empty write to it.
                if (answer.Length > 0)
                    await original.WriteAsync(answer);
            });
        }

        /// <summary>The strings of the request's /aspnet/{controller}: its control's and those of models.xml.</summary>
        public static IDictionary<string, string> ForRequestControl(HttpContext context)
        {
            return ForControl(context, ControlOf(context));
        }

        /// <summary>The strings of a control's samples (SampleStrings.ForControl), once per request.</summary>
        public static IDictionary<string, string> ForControl(HttpContext context, string controlPath)
        {
            string key = "SampleText:" + controlPath;
            if (context.Items.TryGetValue(key, out object cached))
                return (IDictionary<string, string>)cached;

            IFileSystem fileSystem = context.RequestServices.GetRequiredService<IFileSystem>();
            string culture = context.RequestServices.GetRequiredService<IResourceStrings>().Culture;
            Control control = controlPath != null ? new ControlRepository(culture, fileSystem).GetControl(controlPath) : null;
            IDictionary<string, string> strings = SampleStrings.ForControl(control, culture, fileSystem);
            context.Items[key] = strings;
            return strings;
        }

        /// <summary>The strings of the shared scripts in js/ (js.xml).</summary>
        public static IDictionary<string, string> ForSharedScripts(HttpContext context)
        {
            return SampleStrings.ForSharedScripts(context.RequestServices.GetRequiredService<IResourceStrings>().Culture,
                context.RequestServices.GetRequiredService<IFileSystem>());
        }

        /// <summary>
        /// The control of /aspnet/{controller}/…: a control's controller is its path without the hyphens
        /// (infragistics-excel: InfragisticsExcel), as Sample.ControlAspNetPathResolved builds the URL.
        /// </summary>
        private static string ControlOf(HttpContext context)
        {
            string[] segments = (context.Request.Path.Value ?? "").Split('/', StringSplitOptions.RemoveEmptyEntries);
            if (segments.Length < 2 || !segments[0].Equals("aspnet", StringComparison.OrdinalIgnoreCase))
                return null;

            IFileSystem fileSystem = context.RequestServices.GetRequiredService<IFileSystem>();
            return Directory.EnumerateDirectories(fileSystem.MetadataDirectory)
                .Select(Path.GetFileName)
                .FirstOrDefault(name => name.Replace("-", "").Equals(segments[1], StringComparison.OrdinalIgnoreCase));
        }

        /// <summary>
        /// The control of a sample's own script, /HtmlSamples/{control}/{file}.js (the modules of the loader's SystemJS
        /// samples), or null for any other request. The script gets that control's strings, as the sample's page does.
        /// </summary>
        public static string ControlOfSampleScript(HttpContext context)
        {
            string[] segments = (context.Request.Path.Value ?? "").Split('/', StringSplitOptions.RemoveEmptyEntries);
            if (segments.Length != 3 || !segments[0].Equals("HtmlSamples", StringComparison.OrdinalIgnoreCase)
                || !segments[2].EndsWith(".js", StringComparison.OrdinalIgnoreCase))
                return null;

            IFileSystem fileSystem = context.RequestServices.GetRequiredService<IFileSystem>();
            return Directory.EnumerateDirectories(fileSystem.MetadataDirectory)
                .Select(Path.GetFileName)
                .FirstOrDefault(name => name.Equals(segments[1], StringComparison.OrdinalIgnoreCase));
        }

        private static bool IsUtf8Text(HttpResponse response)
        {
            // Not a range (206) or an empty or compressed answer.
            if (response.StatusCode < 200 || response.StatusCode > 299 || response.StatusCode == StatusCodes.Status206PartialContent
                || response.Headers.ContainsKey(HeaderNames.ContentEncoding))
                return false;

            MediaTypeHeaderValue contentType;
            if (!MediaTypeHeaderValue.TryParse(response.ContentType, out contentType))
                return false;
            if (contentType.Charset.HasValue && !contentType.Charset.Equals("utf-8", StringComparison.OrdinalIgnoreCase))
                return false;

            string mediaType = contentType.MediaType.Value.ToLowerInvariant();
            return mediaType.StartsWith("text/") || mediaType == "application/json" || mediaType == "application/javascript"
                || mediaType == "application/xml" || mediaType.EndsWith("+json") || mediaType.EndsWith("+xml");
        }
    }
}
