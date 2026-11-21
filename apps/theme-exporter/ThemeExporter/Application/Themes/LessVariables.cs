using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;

namespace Infragistics.ThemeExporter.Application.Themes
{
    /// <summary>A section of a variables file ("//== Colors"), with its description ("//## …") and variables, in file order.</summary>
    public sealed class LessSection
    {
        public LessSection(string name, string description)
        {
            Name = name;
            Description = description;
        }

        public string Name { get; }
        public string Description { get; internal set; }

        /// <summary>True when the description is the file's own ("//## …"), not a default.</summary>
        public bool HasOwnDescription { get; internal set; }

        public List<LessVariable> Variables { get; } = new List<LessVariable>();
    }

    /// <summary>A variable and its value: <c>@brand-primary: #428bca</c>.</summary>
    public sealed class LessVariable
    {
        public LessVariable(string name, string value)
        {
            Name = name;
            Value = value;
        }

        public string Name { get; }
        public string Value { get; internal set; }
    }

    /// <summary>
    /// A Bootstrap variables.less, as the customize page shows it: its sections and variables. A port of the MVC 5 app's
    /// LessFile and Section, with the same file format (Bootstrap's comments mark the sections).
    ///
    /// A visitor's variables are data, not LESS: only <c>@name: value;</c> lines are read, a value that could end the
    /// statement, open a block, comment out what follows, import a file or read one is refused, and <see cref="ToLess"/>
    /// writes the variables back as plain assignments. So nothing a visitor sends becomes a LESS statement.
    /// </summary>
    public sealed class LessVariables
    {
        private const int MaxValueLength = 500;

        private static readonly Regex TitlePattern = new Regex(@"^(//\s*)(\w+)", RegexOptions.CultureInvariant);
        // "//== Colors" or "// == Colors"
        private static readonly Regex SectionNamePattern = new Regex(@"^(//\s?==)\s*(\w+)", RegexOptions.CultureInvariant);
        // "//## Gray and brand colors for use across Bootstrap."
        private static readonly Regex SectionDescriptionPattern = new Regex(@"^(//\s?##)\s*(.*)", RegexOptions.CultureInvariant);
        // "@gray-darker:            lighten(#000, 13.5%); // #222"
        private static readonly Regex VariablePattern = new Regex(@"^(@\w[\w-]*):\s*([^;]*);+?", RegexOptions.CultureInvariant);
        // What a value may not contain: statement and block delimiters, comments, escapes and backticks, angle brackets (no
        // markup in a style sheet), imports and the functions that read files.
        private static readonly Regex UnsafeValue = new Regex(@"[{};`\\<>]|/\*|//|@import|@plugin|\burl\s*\(|\bdata-uri\s*\(|\bimage-(size|width|height)\s*\(",
            RegexOptions.CultureInvariant | RegexOptions.IgnoreCase);

        private static readonly Dictionary<string, string> DefaultSectionDescriptions = new Dictionary<string, string>
        {
            { "Popovers", "Styles and content like arrows" },
            { "Panels", "Borders, colors and fonts related to panels" },
            { "Forms", "Styling forms" },
            { "Progress", "Styles and colors in progress bars" },
            { "Tabs", "Navigation tabs colors" },
            { "Tooltips", "Define width, opacity and colors" },
            { "Navbar", "Specify background, colors, size, etc." },
            { "Navs", "Shared nav styles" },
            { "Pills", "Background and color" },
            { "Pagination", "Paging related styles" },
            { "Pager", "Borders and colors of the pager" },
            { "Jumbotron", "Define styles that provide maximum impact on the page" },
            { "Labels", "Control how from labels look in your theme" },
            { "Modals", "Define styles for each aspect of modal windows" },
            { "List", "Control how ordered and unordered lists are styled" },
            { "Thumbnails", "Define styles for styling thumbnail images" },
            { "Wells", "Control the color and border of wells" },
            { "Badges", "Define size and color of badges" },
            { "Breadcrumbs", "Control padding and colors of breadcrumb links" },
            { "Carousel", "Define styles for text, colors and carousel captions" },
            { "Close", "Control the font and color of the close button" },
            { "Code", "Define styles for the font and background color of code" },
            { "Type", "Control overall type styles for the theme" },
        };

        private LessVariables()
        {
        }

        /// <summary>The file's title, from a first line such as "// Superhero"; null when it has none.</summary>
        public string Title { get; private set; }

        public List<LessSection> Sections { get; } = new List<LessSection>();

        /// <summary>The variables that were left out, and why: their values are not allowed.</summary>
        public List<string> Refused { get; } = new List<string>();

        /// <summary>Every variable, in order.</summary>
        public IEnumerable<LessVariable> All => Sections.SelectMany(s => s.Variables);

        /// <summary>Reads a variables file. Lines that are not sections, descriptions or variables are ignored.</summary>
        public static LessVariables Parse(string text)
        {
            var result = new LessVariables();
            string[] lines = (text ?? "").Replace("\r\n", "\n").Replace('\r', '\n').Split('\n');
            int start = 0;
            if (lines.Length > 0)
            {
                Match title = TitlePattern.Match(lines[0]);
                if (title.Success)
                {
                    result.Title = title.Groups[2].Value;
                    start = 1;
                }
            }

            LessSection current = null;
            for (int i = start; i < lines.Length; i++)
            {
                string line = lines[i];
                Match match = SectionNamePattern.Match(line);
                if (match.Success)
                {
                    current = result.Section(match.Groups[2].Value, null);
                    continue;
                }
                match = SectionDescriptionPattern.Match(line);
                if (match.Success)
                {
                    current ??= result.Section("Other", null);
                    current.Description = match.Groups[2].Value.Trim();
                    current.HasOwnDescription = true;
                    continue;
                }
                match = VariablePattern.Match(line);
                if (match.Success)
                {
                    string name = match.Groups[1].Value;
                    string value = match.Groups[2].Value.Trim();
                    string reason = Check(value);
                    if (reason != null)
                    {
                        result.Refused.Add($"{name}: {reason}");
                        continue;
                    }
                    current ??= result.Section("Other", null);
                    result.Set(current, name, value);
                }
            }
            result.FillEmptySectionDescriptions();
            return result;
        }

        /// <summary>
        /// The variables of <paramref name="first"/> with those of <paramref name="second"/> applied: a variable of the
        /// second that the first has (in any section) takes its value there; the others are added to the section of the
        /// same name, which is created when needed. The port of LessFile(LessFile, LessFile).
        /// </summary>
        public static LessVariables Merge(LessVariables first, LessVariables second)
        {
            var result = new LessVariables { Title = second.Title ?? first.Title };
            foreach (LessSection section in first.Sections)
            {
                LessSection copy = result.Section(section.Name, section.Description);
                copy.HasOwnDescription = section.HasOwnDescription;
                foreach (LessVariable variable in section.Variables)
                    copy.Variables.Add(new LessVariable(variable.Name, variable.Value));
            }
            foreach (LessSection section in second.Sections)
            {
                // The second file's own description replaces the first's; a default one does not.
                LessSection existing = result.Sections.FirstOrDefault(s => s.Name == section.Name);
                if (existing != null && section.HasOwnDescription)
                {
                    existing.Description = section.Description;
                    existing.HasOwnDescription = true;
                }
                foreach (LessVariable variable in section.Variables)
                {
                    LessVariable known = result.All.FirstOrDefault(v => v.Name == variable.Name);
                    if (known != null)
                    {
                        known.Value = variable.Value;
                        continue;
                    }
                    LessSection target = result.Sections.FirstOrDefault(s => s.Name == section.Name);
                    if (target == null)
                    {
                        target = result.Section(section.Name, section.Description);
                        target.HasOwnDescription = section.HasOwnDescription;
                    }
                    target.Variables.Add(new LessVariable(variable.Name, variable.Value));
                }
            }
            result.Refused.AddRange(first.Refused);
            result.Refused.AddRange(second.Refused);
            result.FillEmptySectionDescriptions();
            return result;
        }

        /// <summary>The variables as a variables.less: the title, then each section's name, description and variables.</summary>
        public string ToLess()
        {
            var less = new StringBuilder();
            if (!string.IsNullOrEmpty(Title))
                less.Append("// ").Append(Title).Append("\r\n");
            foreach (LessSection section in Sections)
            {
                less.Append("//== ").Append(section.Name).Append("\r\n");
                if (!string.IsNullOrEmpty(section.Description))
                    less.Append("//## ").Append(section.Description).Append("\r\n");
                foreach (LessVariable variable in section.Variables)
                    less.Append(variable.Name).Append(": ").Append(variable.Value).Append(";\r\n");
                less.Append("\r\n");
            }
            return less.ToString();
        }

        /// <summary>Null when a value can be used; otherwise why not.</summary>
        internal static string Check(string value)
        {
            if (value.Length > MaxValueLength)
                return "the value is too long";
            if (UnsafeValue.IsMatch(value))
                return "the value contains characters or functions that are not allowed";
            if (value.Any(c => char.IsControl(c)))
                return "the value contains control characters";
            return null;
        }

        private LessSection Section(string name, string description)
        {
            LessSection section = Sections.FirstOrDefault(s => s.Name == name);
            if (section == null)
            {
                section = new LessSection(name, description);
                Sections.Add(section);
            }
            return section;
        }

        private void Set(LessSection section, string name, string value)
        {
            LessVariable variable = section.Variables.FirstOrDefault(v => v.Name == name);
            if (variable == null)
                section.Variables.Add(new LessVariable(name, value));
            else
                variable.Value = value;
        }

        private void FillEmptySectionDescriptions()
        {
            foreach (LessSection section in Sections)
            {
                if (string.IsNullOrEmpty(section.Description))
                    section.Description = DefaultSectionDescriptions.TryGetValue(section.Name, out string description) ? description : "Define styles";
            }
        }
    }
}
