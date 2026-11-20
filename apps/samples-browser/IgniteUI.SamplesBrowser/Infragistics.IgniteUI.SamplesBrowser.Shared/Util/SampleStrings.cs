using System;
using System.Collections.Generic;
using System.Text;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Util
{
    /// <summary>
    /// The $$(key) strings of the samples. The MVC 5 site's build replaced them in the source files of each language
    /// before compiling (BuildHelper -l): a control's HTML samples, controller and views with the strings of its
    /// component.xml, Models/ with models.xml and js/ with js.xml. With one build for both languages, the app replaces
    /// them when it serves a sample, its source code, the answers of its controllers and the files of js/.
    /// </summary>
    public static class SampleStrings
    {
        private const string TokenStart = "$$(";

        /// <summary>
        /// The strings of a control's samples: those of its component.xml, and those of models.xml, which win where
        /// both have a key. The keys they share with different values are used in Models/ only, so this gives every
        /// string the value the build gave it, also where a model's string ends up in a control's page.
        /// </summary>
        public static Dictionary<string, string> ForControl(Control control, string culture, IFileSystem fileSystem)
        {
            var strings = new Dictionary<string, string>();
            if (control != null && control.LocalizedSampleStrings != null)
            {
                foreach (var item in control.LocalizedSampleStrings)
                    strings[item.Key] = item.Value;
            }

            var models = new LocalizedSampleStringRepository(culture).GetLocalizedSampleStrings(fileSystem.ModelsMetadataFile);
            if (models != null)
            {
                foreach (var item in models)
                    strings[item.Key] = item.Value;
            }

            return strings;
        }

        /// <summary>The strings of the shared scripts in js/ (js.xml).</summary>
        public static Dictionary<string, string> ForSharedScripts(string culture, IFileSystem fileSystem)
        {
            return new LocalizedSampleStringRepository(culture).GetLocalizedSampleStrings(fileSystem.JsMetadataFile)
                ?? new Dictionary<string, string>();
        }

        /// <summary>
        /// Replaces each $$(key) of the text that has a string; others stay as they are. Keys may hold any character
        /// but ')' ("Cost/Unit", "Q {0}").
        /// </summary>
        public static string Replace(string text, IDictionary<string, string> strings)
        {
            if (string.IsNullOrEmpty(text) || strings == null || strings.Count == 0)
                return text;

            int start = text.IndexOf(TokenStart, StringComparison.Ordinal);
            if (start < 0)
                return text;

            var result = new StringBuilder(text.Length);
            int copied = 0;
            while (start >= 0)
            {
                int keyStart = start + TokenStart.Length;
                int end = text.IndexOf(')', keyStart);
                if (end < 0)
                    break;

                string value;
                if (strings.TryGetValue(text.Substring(keyStart, end - keyStart), out value))
                {
                    result.Append(text, copied, start - copied).Append(value);
                    copied = end + 1;
                    start = text.IndexOf(TokenStart, copied, StringComparison.Ordinal);
                }
                else
                {
                    start = text.IndexOf(TokenStart, keyStart, StringComparison.Ordinal);
                }
            }

            if (copied == 0)
                return text;

            result.Append(text, copied, text.Length - copied);
            return result.ToString();
        }
    }
}
