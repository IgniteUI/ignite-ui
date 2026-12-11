using System.Collections.Generic;
using Infragistics.ThemeExporter.Application.Themes;

namespace Infragistics.ThemeExporter.Models
{
    /// <summary>The start page: the four themes, the selected one previewed, its starter downloads.</summary>
    public sealed class StartPageModel
    {
        public string Theme { get; init; }
    }

    /// <summary>
    /// The customize page: the variables in sections. <see cref="Theme"/> is a product theme, or "custom" for an uploaded
    /// file, whose variables (<see cref="OriginalContent"/>) "Reset to defaults" goes back to.
    /// </summary>
    public sealed class CustomizeModel
    {
        public string Theme { get; init; }
        public LessVariables Variables { get; init; }
        public string OriginalContent { get; init; }
        public string Error { get; init; }
        public bool IsCustom => Theme == ProductThemes.CustomTheme;
    }

    /// <summary>The preview page of customized variables, which it carries for the preview, the downloads and going back.</summary>
    public sealed class PreviewModel
    {
        public string Theme { get; init; }
        public string LessContent { get; init; }
        public string OriginalContent { get; init; }
    }

    /// <summary>The upload page; after "Upload &amp; Finish", the uploaded variables for the downloads.</summary>
    public sealed class UploadModel
    {
        public string Error { get; init; }
        public string LessContent { get; init; }
        public bool HasResult => LessContent != null;
    }

    /// <summary>The widgets the preview shows, in a theme: a product theme's CSS, or compiled CSS as a data URL.</summary>
    public sealed class WidgetsModel
    {
        /// <summary>The product theme whose bootstrap.min.css the page uses.</summary>
        public string Theme { get; init; }
        public string ThemeCssUrl { get; init; }
        public string Error { get; init; }
        public string Locale { get; init; }
    }

    /// <summary>The kinds of download, with their labels, as the download menus list them.</summary>
    public static class DownloadMenu
    {
        public static readonly IReadOnlyList<DownloadKind> Kinds = new[] { DownloadKind.Theme, DownloadKind.Less, DownloadKind.Css };

        public static string Value(DownloadKind kind) => kind.ToString().ToLowerInvariant();
    }
}
