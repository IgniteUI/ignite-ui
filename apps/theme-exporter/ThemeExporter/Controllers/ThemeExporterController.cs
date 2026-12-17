using System;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text;
using Infragistics.ThemeExporter.Application;
using Infragistics.ThemeExporter.Application.Themes;
using Infragistics.ThemeExporter.Content;
using Infragistics.ThemeExporter.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace Infragistics.ThemeExporter.Controllers
{
    /// <summary>
    /// The pages of the theme generator, under /bootstrap-theme-generator, with the MVC 5 app's URLs: the start page per
    /// theme (/, /default/, /superhero/, /flatly/, /yeti/), Help and theme/{upload, customize, preview, widgets, download,
    /// error}.
    ///
    /// Stateless: nothing is kept between requests. The customize, preview and upload pages carry the visitor's variables
    /// in the form and post them with every step; the preview CSS and every download are built in the response. There
    /// is no session and no per-visitor folder, so any instance can serve any request and no request names a file.
    ///
    /// Every post carries the antiforgery token of the page's form (@Html.AntiForgeryToken()) and is refused without it.
    /// The instances share the keys that protect the tokens through ThemeExporter:DataProtectionKeysPath (Program.cs).
    /// </summary>
    public sealed class ThemeExporterController : Controller
    {
        private const string ThemeRoute = "{theme:regex(^(default|superhero|flatly|yeti)$)}";

        private readonly ThemeCompiler _compiler;
        private readonly ThemePackager _packager;
        private readonly ThemeExporterOptions _options;

        public ThemeExporterController(ThemeCompiler compiler, ThemePackager packager, IOptions<ThemeExporterOptions> options)
        {
            _compiler = compiler;
            _packager = packager;
            _options = options.Value;
        }

        private static string Language => CultureInfo.CurrentUICulture.TwoLetterISOLanguageName;

        [HttpGet("")]
        [HttpGet(ThemeRoute)]
        public IActionResult Index(string theme = ProductThemes.DefaultTheme)
        {
            return View("Index", new StartPageModel { Theme = ProductThemes.IsTheme(theme) ? theme : ProductThemes.DefaultTheme });
        }

        [HttpGet("Help")]
        public IActionResult Help() => View("Help");

        [HttpGet("theme/error")]
        public IActionResult Error() => View("Error");

        /// <summary>The preview of a starter theme (the start page's frame).</summary>
        [HttpGet("theme/widgets")]
        public IActionResult Widgets(string theme)
        {
            string name = ProductThemes.IsTheme(theme) ? theme : ProductThemes.DefaultTheme;
            return View("Widgets", new WidgetsModel
            {
                Theme = name,
                ThemeCssUrl = Url.Content($"~/igniteui/css/themes/bootstrap3/{name}/infragistics.theme.css"),
                Locale = Language,
            });
        }

        /// <summary>The preview of customized variables (the preview page posts them into its frame).</summary>
        [HttpPost("theme/widgets")]
        [RequestSizeLimit(4 * 1024 * 1024)]
        [ValidateAntiForgeryToken]
        public IActionResult Widgets([FromForm] string theme, [FromForm] string lessContent)
        {
            string source = ProductThemes.SourceTheme(theme);
            if (!TryVariables(theme, lessContent, out LessVariables variables, out string error) || !TryCompile(theme, variables, out string css, out error))
                return View("Widgets", new WidgetsModel { Theme = source, Locale = Language, Error = error });

            string preview = ThemeCompiler.ForPreview(css, Url.Content($"~/igniteui/css/themes/bootstrap3/{source}/"));
            // A data URL: the CSS is an attribute value, so it can't end the markup it is in.
            string dataUrl = "data:text/css;base64," + Convert.ToBase64String(Encoding.UTF8.GetBytes(preview));
            return View("Widgets", new WidgetsModel { Theme = source, Locale = Language, ThemeCssUrl = dataUrl });
        }

        /// <summary>Customizing a starter theme: its variables.</summary>
        [HttpGet("theme/customize")]
        public IActionResult Customize(string theme)
        {
            string name = ProductThemes.IsTheme(theme) ? theme : ProductThemes.DefaultTheme;
            return View("Customize", new CustomizeModel { Theme = name, Variables = _compiler.Variables(name, null) });
        }

        /// <summary>Back to customizing (from the preview, or "Reset to defaults" of an uploaded file).</summary>
        [HttpPost("theme/customize")]
        [RequestSizeLimit(4 * 1024 * 1024)]
        [ValidateAntiForgeryToken]
        public IActionResult Customize([FromForm] string theme, [FromForm] string lessContent, [FromForm] string originalContent)
        {
            string name = Name(theme);
            if (!TryVariables(name, lessContent, out LessVariables variables, out string error))
                return View("Customize", new CustomizeModel { Theme = name, Variables = _compiler.Variables(name, null), OriginalContent = originalContent, Error = error });
            return View("Customize", new CustomizeModel { Theme = name, Variables = variables, OriginalContent = originalContent });
        }

        /// <summary>The preview of customized variables: they are compiled once here, so an error goes back to customizing.</summary>
        [HttpPost("theme/preview")]
        [RequestSizeLimit(4 * 1024 * 1024)]
        [ValidateAntiForgeryToken]
        public IActionResult Preview([FromForm] string theme, [FromForm] string lessContent, [FromForm] string originalContent)
        {
            string name = Name(theme);
            if (!TryVariables(name, lessContent, out LessVariables variables, out string error) || !TryCompile(name, variables, out _, out error))
                return View("Customize", new CustomizeModel { Theme = name, Variables = variables ?? _compiler.Variables(name, null), OriginalContent = originalContent, Error = error });
            return View("Preview", new PreviewModel { Theme = name, LessContent = variables.ToLess(), OriginalContent = originalContent });
        }

        [HttpGet("theme/upload")]
        public IActionResult Upload() => View("Upload", new UploadModel());

        /// <summary>
        /// A visitor's Bootstrap variables.less: "finish" compiles it and offers the downloads, "customize" opens it in the
        /// customize page. The file is read as text and parsed; it is never stored.
        /// </summary>
        [HttpPost("theme/upload")]
        [RequestSizeLimit(1024 * 1024)]
        [RequestFormLimits(MultipartBodyLengthLimit = 1024 * 1024)]
        [ValidateAntiForgeryToken]
        public IActionResult Upload(IFormFile file, [FromForm] string mode)
        {
            if (file == null || file.Length == 0)
                return View("Upload", new UploadModel { Error = Strings.NoFile });
            if (!string.Equals(Path.GetExtension(file.FileName), ".less", StringComparison.OrdinalIgnoreCase))
                return View("Upload", new UploadModel { Error = Strings.ErrorMessage + " " + Strings.BadFileExtensionErrorDetail });
            if (file.Length > _options.MaxVariablesBytes)
                return View("Upload", new UploadModel { Error = string.Format(CultureInfo.CurrentCulture, Strings.FileTooLarge, _options.MaxVariablesBytes / 1024) });

            string text;
            using (var reader = new StreamReader(file.OpenReadStream(), Encoding.UTF8, detectEncodingFromByteOrderMarks: true))
                text = reader.ReadToEnd();
            LessVariables uploaded = LessVariables.Parse(text);
            if (uploaded.Refused.Count > 0)
                return View("Upload", new UploadModel { Error = string.Format(CultureInfo.CurrentCulture, Strings.RefusedVariables, string.Join("; ", uploaded.Refused)) });
            if (!uploaded.All.Any())
                return View("Upload", new UploadModel { Error = Strings.ErrorMessage });

            string theme = ProductThemes.CustomTheme;
            LessVariables variables = _compiler.Variables(theme, uploaded);
            if (mode == "customize")
                return View("Customize", new CustomizeModel { Theme = theme, Variables = variables, OriginalContent = uploaded.ToLess() });
            if (!TryCompile(theme, variables, out _, out string error))
                return View("Upload", new UploadModel { Error = error });
            return View("Upload", new UploadModel { LessContent = variables.ToLess() });
        }

        /// <summary>A starter theme's download.</summary>
        [HttpGet("theme/download")]
        public IActionResult Download(string theme, string kind)
        {
            if (!ProductThemes.IsTheme(theme) || !TryKind(kind, out DownloadKind downloadKind))
                return NotFound();
            ThemeDownload download = _packager.Starter(theme, downloadKind);
            return File(download.Content, download.ContentType, download.FileName);
        }

        /// <summary>A customized theme's download, built from the posted variables.</summary>
        [HttpPost("theme/download")]
        [RequestSizeLimit(4 * 1024 * 1024)]
        [ValidateAntiForgeryToken]
        public IActionResult Download([FromForm] string theme, [FromForm] string lessContent, [FromForm] string kind)
        {
            string name = Name(theme);
            if (!TryKind(kind, out DownloadKind downloadKind))
                return NotFound();
            if (!TryVariables(name, lessContent, out LessVariables variables, out string error) || !TryCompile(name, variables, out string css, out error))
                return View("Error", error);
            ThemeDownload download = _packager.Custom(name, variables.ToLess(), css, downloadKind);
            return File(download.Content, download.ContentType, download.FileName);
        }

        // A product theme, or "custom".
        private static string Name(string theme) => ProductThemes.IsTheme(theme) ? theme : ProductThemes.CustomTheme;

        private static bool TryKind(string kind, out DownloadKind result)
        {
            result = default;
            return kind != null && Enum.TryParse(kind, ignoreCase: true, out result) && Enum.IsDefined(result);
        }

        // The posted variables, applied to the theme's: false, with the reason, when they can't be used.
        private bool TryVariables(string theme, string lessContent, out LessVariables variables, out string error)
        {
            variables = null;
            error = null;
            if (lessContent != null && Encoding.UTF8.GetByteCount(lessContent) > _options.MaxVariablesBytes)
            {
                error = string.Format(CultureInfo.CurrentCulture, Strings.FileTooLarge, _options.MaxVariablesBytes / 1024);
                return false;
            }
            LessVariables posted = LessVariables.Parse(lessContent);
            if (posted.Refused.Count > 0)
            {
                error = string.Format(CultureInfo.CurrentCulture, Strings.RefusedVariables, string.Join("; ", posted.Refused));
                return false;
            }
            variables = _compiler.Variables(theme, posted);
            return true;
        }

        private bool TryCompile(string theme, LessVariables variables, out string css, out string error)
        {
            try
            {
                css = _compiler.Compile(theme, variables);
                error = null;
                return true;
            }
            catch (ThemeCompileException e)
            {
                css = null;
                error = string.Format(CultureInfo.CurrentCulture, Strings.CompileFailed, e.Message);
                return false;
            }
        }
    }
}
