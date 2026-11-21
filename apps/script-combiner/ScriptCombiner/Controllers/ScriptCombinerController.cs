using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Application.Accounts;
using Infragistics.ScriptCombiner.Application.Combining;
using Infragistics.ScriptCombiner.Application.Packages;
using Infragistics.ScriptCombiner.Content;
using Infragistics.ScriptCombiner.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Infragistics.ScriptCombiner.Controllers
{
    /// <summary>
    /// The page ("/" under /download) and its download post. Signed-in users only, as before (the policy is in
    /// Program.cs: none when sign-in is not configured). Whether a download is licensed or trial is decided here, from
    /// the user's eligibility, before any file is read; the page's "t"/"r" field is ignored.
    /// </summary>
    [Authorize(Policy = SignInPolicy.Name)]
    public sealed class ScriptCombinerController : Controller
    {
        private readonly ProductPackageStore _store;
        private readonly CustomBuildService _builds;
        private readonly IEligibilityService _eligibility;

        public ScriptCombinerController(ProductPackageStore store, CustomBuildService builds, IEligibilityService eligibility)
        {
            _store = store;
            _builds = builds;
            _eligibility = eligibility;
        }

        private static string Language => CultureInfo.CurrentUICulture.TwoLetterISOLanguageName;

        [HttpGet("")]
        public async Task<IActionResult> Index(CancellationToken cancellationToken)
        {
            ProductFlavor flavor = await FlavorAsync(cancellationToken);
            return Page(flavor, new Selection());
        }

        /// <summary>
        /// The download, or the page again when the version select changed (":vchange"). The form fields are those of the
        /// MVC 5 page; only UserValue and UserVersion are read.
        /// </summary>
        [HttpPost("")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Index([FromForm(Name = "UserValue")] string userValue, [FromForm(Name = "UserVersion")] string userVersion,
            CancellationToken cancellationToken)
        {
            ProductFlavor flavor = await FlavorAsync(cancellationToken);
            Selection selection = Selection.Parse(userValue);
            if (string.IsNullOrEmpty(selection.Version) && !string.IsNullOrEmpty(userVersion))
                selection = new Selection { WidgetIndexes = selection.WidgetIndexes, Theme = selection.Theme, Locale = selection.Locale, Version = userVersion, VersionChanged = selection.VersionChanged };

            if (selection.VersionChanged || selection.WidgetIndexes.Count == 0)
                return Page(flavor, selection);

            BuiltDownload download = await _builds.BuildAsync(new BuildRequest
            {
                Flavor = flavor,
                Language = Language,
                Version = selection.Version,
                Selection = selection,
            }, cancellationToken);
            if (download == null)
                return Page(flavor, new Selection());
            return PhysicalFile(download.Path, "application/zip", download.FileName);
        }

        private async Task<ProductFlavor> FlavorAsync(CancellationToken cancellationToken)
        {
            // Licensed only for an eligible user, and only when licensed versions are offered at all.
            bool eligible = User.Identity?.IsAuthenticated == true && await _eligibility.IsEligibleAsync(User, cancellationToken);
            return eligible && _store.GetVersions(ProductFlavor.Licensed, Language).Count > 0 ? ProductFlavor.Licensed : ProductFlavor.Trial;
        }

        private IActionResult Page(ProductFlavor flavor, Selection selection)
        {
            IReadOnlyList<ProductVersion> versions = _store.GetVersions(flavor, Language);
            string version = versions.Any(v => v.Text == selection.Version) ? selection.Version : versions.FirstOrDefault()?.Text;
            Catalog catalog = version == null ? null : _builds.GetCatalog(flavor, Language, version);
            string format = flavor == ProductFlavor.Licensed ? Strings.LicensedVersion : Strings.TrialVersion + " ({1})";

            var model = new ScriptCombinerViewModel
            {
                Flavor = flavor,
                Versions = versions.Select(v => new VersionOption { Version = v.Text, Description = string.Format(CultureInfo.InvariantCulture, format, v.Volume, v.Text) }).ToList(),
                Version = version,
                Catalog = catalog,
                Theme = Choices.Theme(selection.Theme),
                Locale = Choices.Locale(selection.Locale, Language),
                Checked = new HashSet<int>(selection.WidgetIndexes),
            };
            Response.StatusCode = catalog == null ? 503 : 200;
            return View("ScriptCombiner", model);
        }
    }

    /// <summary>
    /// GET api/filelist?userValue=…: the scripts and style sheets the page lists for a selection, as the MVC 5 Web API
    /// answered ({ "Scripts": […], "Css": […] }). Also under download/api/filelist and {version}/download/api/filelist,
    /// the paths the old page's relative URL reached. Anonymous, as before; the version must be one the caller's flavor
    /// offers.
    /// </summary>
    public sealed class FileListController : ControllerBase
    {
        private readonly ProductPackageStore _store;
        private readonly CustomBuildService _builds;
        private readonly IEligibilityService _eligibility;

        public FileListController(ProductPackageStore store, CustomBuildService builds, IEligibilityService eligibility)
        {
            _store = store;
            _builds = builds;
            _eligibility = eligibility;
        }

        [HttpGet("api/filelist")]
        [HttpGet("download/api/filelist")]
        [HttpGet("{ignored}/download/api/filelist")]
        public async Task<IActionResult> Get([FromQuery] string userValue, CancellationToken cancellationToken)
        {
            Selection selection = Selection.Parse(userValue);
            string language = CultureInfo.CurrentUICulture.TwoLetterISOLanguageName;
            bool eligible = User.Identity?.IsAuthenticated == true && await _eligibility.IsEligibleAsync(User, cancellationToken);
            ProductFlavor flavor = eligible && _store.GetVersions(ProductFlavor.Licensed, language).Count > 0 ? ProductFlavor.Licensed : ProductFlavor.Trial;
            FileList files = selection.Version == null ? null : _builds.GetFileList(flavor, language, selection.Version, selection);
            return files == null ? NotFound() : Ok(files);
        }
    }

    /// <summary>The authorization policy of the page: a signed-in user, or anyone when sign-in is not configured.</summary>
    public static class SignInPolicy
    {
        public const string Name = "SignIn";
    }
}
