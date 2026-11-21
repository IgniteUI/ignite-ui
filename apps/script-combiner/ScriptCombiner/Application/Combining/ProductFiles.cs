using System;
using System.Collections.Generic;
using System.IO;
using System.Text;
using System.Text.RegularExpressions;

namespace Infragistics.ScriptCombiner.Application.Combining
{
    /// <summary>
    /// Reading the product's files for a combined download. A port of the MVC 5 app's FileUtils.GetFileContent and
    /// Utils.CleanCssContent, which are tuned to the product's minified files: keep them in step with those files.
    /// </summary>
    public static class ProductFiles
    {
        private const string License = ";(function(factory){if(typeof define===\"function\"&&define.amd){define([\"jquery\"],factory)}else{factory(jQuery)}})(function($){$(document).ready(function(){var wm=$(\"#__ig_wm__\").length>0?$(\"#__ig_wm__\"):$(\"<div id='__ig_wm__'></div>\").appendTo(document.body);wm.css({position:\"fixed\",bottom:0,right:0,zIndex:1e3}).addClass(\"ui-igtrialwatermark\")})});";
        // The trial watermark snippet as the modules have it from 17.2 on.
        private const string License2 = ";(function(factory){if(typeof define===\"function\"&&define.amd){define(\"watermark\",[\"jquery\"],factory)}else{factory(jQuery)}})(function($){$(document).ready(function(){var wm=$(\"#__ig_wm__\").length>0?$(\"#__ig_wm__\"):$(\"<div id='__ig_wm__'></div>\").appendTo(document.body);wm.css({position:\"fixed\",bottom:0,right:0,zIndex:1e3}).addClass(\"ui-igtrialwatermark\")})});";

        private static readonly Regex AmdDeclaration = new Regex(@"\(function\s*\(factory\)\s*\{[\s\S]*?\(function\s*\((\$?)\)\s*\{", RegexOptions.CultureInvariant);
        private static readonly Regex RemoveFromCombined = new Regex(@"\}\)\)\;\s*\/\/\s*REMOVE_FROM_COMBINED_FILE.*", RegexOptions.CultureInvariant);

        /// <summary>The product's files are UTF-8 with a byte order mark, and so are the combined ones.</summary>
        public static readonly Encoding Utf8WithBom = new UTF8Encoding(encoderShouldEmitUTF8Identifier: true);

        /// <summary>
        /// A module's script for the combined file: its AMD wrapper removed, so that one UMD wrapper around the whole file
        /// defines it, and a trial module's watermark snippet kept at its end. "" when the file does not exist.
        /// </summary>
        public static string ReadModule(string path)
        {
            if (path == null || !File.Exists(path))
                return "";
            string text = File.ReadAllText(path);

            // Some trial modules have a new line inside the watermark snippet.
            if (text.Contains(";\nwm.css", StringComparison.Ordinal))
                text = text.Replace(";\nwm.css", ";wm.css");
            if (!AmdDeclaration.IsMatch(text))
                return text;
            // This module has AMD dependencies that cannot be detected; it is used as it is.
            if (path.EndsWith("infragistics.documents.core_openxml.js", StringComparison.Ordinal))
                return text;

            // The last new line could come between the code and the watermark snippet.
            int lastNewLine = text.LastIndexOf('\n');
            if (lastNewLine >= 0)
                text = text.Substring(0, lastNewLine) + text.Substring(lastNewLine + 1);

            int licenseStart = text.IndexOf(License, StringComparison.Ordinal) > 0 ? text.IndexOf(License, StringComparison.Ordinal) : text.IndexOf(License2, StringComparison.Ordinal);
            bool hasLicense = licenseStart >= 0;
            if (hasLicense)
                text = text.Substring(0, licenseStart);

            text = AmdDeclaration.Replace(text, "(function ($) {");
            // Minified files have no comments, so no REMOVE_FROM_COMBINED_FILE markers.
            bool minified = !RemoveFromCombined.IsMatch(text);
            text = RemoveFromCombined.Replace(text, "})($);");

            const string jQueryCall = "(jQuery)";
            var result = new StringBuilder();
            if (text.LastIndexOf(jQueryCall, StringComparison.Ordinal) + jQueryCall.Length == text.Length)
                result.Append(text.Replace(jQueryCall, "($);"));
            else if (minified)
                result.Append(text.EndsWith(";", StringComparison.Ordinal) ? text.Substring(0, text.Length - 1) + "($);" : text + "($)");
            else
                result.Append(text);

            if (hasLicense)
                result.Append(License);
            return result.ToString();
        }

        /// <summary>A file's content, "" when it does not exist.</summary>
        public static string ReadText(string path)
        {
            return path != null && File.Exists(path) ? File.ReadAllText(path) : "";
        }

        /// <summary>
        /// The combined style sheet made smaller: comments, new lines and extra spaces removed, and image URLs pointed
        /// at the images folder next to it ("../images/" → "images/").
        /// </summary>
        public static string CleanCss(string css)
        {
            var builder = new StringBuilder(css);
            var comments = new List<(int Start, int Length)>();
            int start = 0, end = 1;
            while (end > 0 && (start = css.IndexOf("/*", start, StringComparison.Ordinal)) >= 0)
            {
                end = css.IndexOf("*/", start + 1, StringComparison.Ordinal);
                if (end > 0)
                    comments.Add((start, end - start + 2));
                start = end + 1;
            }
            for (int i = comments.Count - 1; i >= 0; i--)
                builder.Remove(comments[i].Start, comments[i].Length);

            builder.Replace("../images/", "images/").Replace("\n", "").Replace("\r", "").Replace("\t", "");
            builder.Replace("  ", " ").Replace("  ", " ").Replace("; ", ";").Replace(" :", ":").Replace(": ", ":")
                .Replace(" {", "{").Replace("} ", "}").Replace("{ ", "{").Replace(" }", "}");
            return builder.ToString();
        }
    }
}
