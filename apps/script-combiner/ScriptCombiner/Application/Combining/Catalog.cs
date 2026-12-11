using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Xml.Linq;

namespace Infragistics.ScriptCombiner.Application.Combining
{
    /// <summary>A control or feature of the catalog: one "widget" entry of infragistics.loader.js.</summary>
    public sealed class Widget
    {
        /// <summary>The key: the widget's name, or "parent_name" for a child such as igGrid's features.</summary>
        public string Name { get; set; }
        public string Label { get; set; }
        public string Parent { get; set; }
        public string Description { get; set; }
        public string Group { get; set; }
        public List<string> Dependencies { get; set; }
        public List<string> Scripts { get; set; }
        public List<string> Locale { get; set; }
        public List<string> Css { get; set; }
        public bool Hidden { get; set; }
        public SortedList<string, Widget> Children { get; set; }

        /// <summary>The widget's position in the loader: what the page posts for a checked widget.</summary>
        public int Index { get; set; }

        /// <summary>The dependencies as the page's "dp_ids" attribute lists them.</summary>
        public string GetDependencyIds()
        {
            return Dependencies == null ? "" : string.Join(",", Enumerable.Reverse(Dependencies));
        }
    }

    /// <summary>The widgets of one product version, parsed from its loader, with groups and descriptions in one language.</summary>
    public sealed class Catalog
    {
        /// <summary>The top-level widgets, by name. Children are under their parent's <see cref="Widget.Children"/>.</summary>
        public SortedDictionary<string, Widget> Widgets { get; init; }

        /// <summary>Every widget, children included, by loader index.</summary>
        public IReadOnlyDictionary<int, Widget> ByIndex { get; init; }

        /// <summary>The groups in the loader's order, with their top-level widgets.</summary>
        public IReadOnlyList<KeyValuePair<string, SortedDictionary<string, Widget>>> Groups { get; init; }

        /// <summary>The version in the loader's license header ("Infragistics.Web.Loader 25.1.3"), null when it has none.</summary>
        public string LoaderVersion { get; init; }
    }

    /// <summary>
    /// The localized group names and widget descriptions of descriptions.xml (English and Japanese). Other languages
    /// get the English ones.
    /// </summary>
    public sealed class Descriptions
    {
        private readonly Dictionary<string, Dictionary<string, string>> _groups = new();
        private readonly Dictionary<string, Dictionary<string, string>> _widgets = new();

        // <ScriptCombiner><LocalizedContent Language="en"><Groups>|<Components><LocalizedDescriptionString ID="…" Value="…" />
        public Descriptions(string file)
        {
            XDocument document = XDocument.Load(file);
            foreach (XElement content in document.Root.Elements("LocalizedContent"))
            {
                string language = ((string)content.Attribute("Language") ?? "").ToLowerInvariant();
                _groups[language] = Entries(content.Element("Groups"));
                _widgets[language] = Entries(content.Element("Components"));
            }
        }

        private static Dictionary<string, string> Entries(XElement parent)
        {
            var entries = new Dictionary<string, string>(StringComparer.Ordinal);
            foreach (XElement entry in parent?.Elements("LocalizedDescriptionString") ?? Enumerable.Empty<XElement>())
            {
                string id = (string)entry.Attribute("ID");
                if (!string.IsNullOrEmpty(id))
                    entries[id] = ((string)entry.Attribute("Value") ?? "").Trim();
            }
            return entries;
        }

        /// <summary>The name of a loader group key ("gridGroup"), or the key when descriptions.xml lacks it.</summary>
        public string Group(string key, string language)
        {
            return Lookup(_groups, key, language) ?? key;
        }

        /// <summary>The description of a widget ("igGrid"), or "" when descriptions.xml lacks it.</summary>
        public string Widget(string name, string language)
        {
            return Lookup(_widgets, name, language) ?? "";
        }

        private static string Lookup(Dictionary<string, Dictionary<string, string>> table, string key, string language)
        {
            if (table.TryGetValue(language ?? "en", out Dictionary<string, string> entries) && entries.TryGetValue(key, out string value))
                return value;
            return table.TryGetValue("en", out entries) && entries.TryGetValue(key, out value) ? value : null;
        }
    }

    /// <summary>
    /// Reads the widget catalog out of a product version's js/infragistics.loader.js: $.ig.loaderClass.locale's groups and
    /// $.ig.dependencies' widgets with their parents, dependencies, scripts, locale files and styles. A port of the MVC 5
    /// app's string parsing (ScriptCombinerModel.GetWidgets, ModelUtils, Utils), which the loader's minified shape suits.
    /// </summary>
    public static class LoaderParser
    {
        internal const string GroupsContainer = "$.ig.loaderClass.locale";

        /// <summary>Parses a loader. Returns null when it does not have the expected shape.</summary>
        public static Catalog Parse(string loader, Descriptions descriptions, string language)
        {
            var groupsMap = new Dictionary<string, string>();
            var groups = new List<KeyValuePair<string, SortedDictionary<string, Widget>>>();
            if (!ParseGroups(loader, descriptions, language, groupsMap, groups))
                return null;

            int start = loader.IndexOf("widget:", StringComparison.Ordinal) + 7;
            int end = start < 7 ? -1 : loader.IndexOf("];", start + 10, StringComparison.Ordinal);
            if (start < 7 || end < 0)
                return null;
            string[] items = loader.Substring(start, end - start).Split(new[] { "widget:" }, StringSplitOptions.None);

            var widgets = new SortedDictionary<string, Widget>(StringComparer.Ordinal);
            var all = new SortedDictionary<string, Widget>(StringComparer.Ordinal);
            var byIndex = new Dictionary<int, Widget>();
            for (int i = 0; i < items.Length; i++)
            {
                string item = items[i].Trim().Replace('"', '\'').Substring(1);
                int quote = item.IndexOf('\'');
                string name = item.Substring(0, quote);
                if (name.IndexOf('*') > 0)
                    continue;
                item = item.Substring(quote);

                // A parent may have been added already, as a placeholder, by one of its children.
                bool exists = widgets.TryGetValue(name, out Widget widget);
                widget ??= new Widget();
                widget.Description = descriptions.Widget(name, language);
                widget.Hidden = item.Contains("internal: true") || item.Contains("internal:true");
                widget.Index = i;
                widget.Name = name;
                string label = name.StartsWith("ig", StringComparison.Ordinal) ? name.Substring(2) : name;
                if (label.Length > 2 && label[0] == 'm' && char.IsUpper(label[1]))
                    label = label.Substring(1);
                widget.Label = label;
                widget.Group = GetGroup(item, groupsMap);

                int parentStart = item.IndexOf("parentWidget:", StringComparison.Ordinal);
                if (parentStart >= 0)
                {
                    parentStart = item.IndexOf('\'', parentStart);
                    string parentName = item.Substring(parentStart + 1, item.IndexOf('\'', parentStart + 2) - parentStart - 1);
                    int comma = parentName.IndexOf(',');
                    if (comma > 0)
                        parentName = parentName.Substring(0, comma).Trim();
                    widget.Parent = parentName;
                    if (!string.IsNullOrEmpty(parentName))
                        widget.Name = parentName + "_" + name;
                    if (!widgets.TryGetValue(parentName, out Widget parent))
                    {
                        parent = new Widget();
                        widgets.Add(parentName, parent);
                    }
                    parent.Children ??= new SortedList<string, Widget>(StringComparer.Ordinal);
                    if (!parent.Children.ContainsKey(name))
                        parent.Children.Add(name, widget);
                    all.TryAdd(name, widget);
                }
                else if (!exists)
                {
                    widgets.Add(name, widget);
                    all.Add(name, widget);
                }

                widget.Dependencies = GetDependencies(item, "dependency:", all);
                widget.Css = GetListProperty(item, "css:");
                widget.Scripts = GetListProperty(item, "scripts:");
                widget.Locale = GetListProperty(item, name == "regional" ? "regional:" : "locale:");
                byIndex[i] = widget;
            }

            // Top-level widgets go to their group, or to the last group when theirs is unknown.
            foreach (KeyValuePair<string, Widget> pair in widgets)
            {
                string group = pair.Value.Group;
                KeyValuePair<string, SortedDictionary<string, Widget>> target = groups.FirstOrDefault(g => g.Key == group);
                if (target.Value == null)
                    target = groups[groups.Count - 1];
                target.Value.Add(pair.Key, pair.Value);
            }

            return new Catalog { Widgets = widgets, ByIndex = byIndex, Groups = groups, LoaderVersion = GetLoaderVersion(loader) };
        }

        /// <summary>The version in the loader's license header, null when it has none or only the build placeholder.</summary>
        public static string GetLoaderVersion(string loader)
        {
            const string key = "Infragistics.Web.Loader ";
            int start = loader.IndexOf(key, StringComparison.Ordinal);
            if (start < 0 || start > 100)
                return null;
            start += key.Length;
            int end = loader.IndexOf('\n', start);
            if (end < start)
                return null;
            string version = loader.Substring(start, end - start).Trim();
            return version.Contains("<build_number>", StringComparison.Ordinal) || version.Length == 0 ? null : version;
        }

        private static bool ParseGroups(string loader, Descriptions descriptions, string language, Dictionary<string, string> map,
            List<KeyValuePair<string, SortedDictionary<string, Widget>>> groups)
        {
            int length = GroupsContainer.Length;
            int start = loader.IndexOf(GroupsContainer, StringComparison.Ordinal) + length;
            if (start < length || loader.IndexOf('=', start) - start > 4)
                return false;
            start = loader.IndexOf('{', start) + 1;
            int end = loader.IndexOf("};", start, StringComparison.Ordinal);
            if (start < length || end - start < 20)
                return false;
            string[] items = loader.Substring(start, end - start).Replace('"', '\'').Replace("\t", "").Replace("\n", "").Replace("\r", "").Split(',');
            foreach (string entry in items)
            {
                int keyEnd = entry.IndexOf("Group:", StringComparison.Ordinal);
                if (keyEnd < 1)
                    continue;
                string key = entry.Substring(0, keyEnd + 5).Trim();
                int valueStart = entry.IndexOf('\'', keyEnd + 6);
                if (valueStart < 8)
                    continue;
                if (entry.IndexOf('\'', valueStart + 2) > valueStart && !map.ContainsKey(key))
                {
                    string name = descriptions.Group(key, language);
                    map.Add(key, name);
                    groups.Add(new KeyValuePair<string, SortedDictionary<string, Widget>>(name, new SortedDictionary<string, Widget>(StringComparer.Ordinal)));
                }
            }
            return groups.Count > 0;
        }

        private static string GetGroup(string item, Dictionary<string, string> map)
        {
            int start = item.IndexOf("group:", StringComparison.Ordinal);
            if (start > 1)
                start = item.IndexOf(GroupsContainer + ".", start + 6, StringComparison.Ordinal);
            if (start < 6)
                return null;
            start += GroupsContainer.Length + 1;
            int end = start;
            while (++end < item.Length)
            {
                if (!char.IsLetter(item[end]))
                {
                    string key = item.Substring(start, end - start);
                    if (map.TryGetValue(key, out string name))
                        return name;
                }
            }
            return null;
        }

        // A loader property that is a list of strings: scripts: ['a', 'b'].
        internal static List<string> GetListProperty(string item, string property)
        {
            List<string> list = null;
            int start = item.IndexOf(property, StringComparison.Ordinal);
            int end = start > 0 ? item.IndexOf(']', start) : 0;
            if (end <= 0)
                return null;
            foreach (string part in item.Substring(start, end - start).Split(','))
            {
                int open = part.IndexOf('\'');
                int close = open >= 0 ? part.IndexOf('\'', open + 1) : 0;
                if (close > 0)
                    (list ??= new List<string>()).Add(part.Substring(open + 1, close - open - 1));
            }
            return list;
        }

        // dependency: [{name: 'a'}, {name: 'b', parentWidget: 'c'}], expanded with the dependencies' own dependencies.
        private static List<string> GetDependencies(string item, string property, SortedDictionary<string, Widget> widgets)
        {
            List<string> list = null;
            int start = item.IndexOf(property, StringComparison.Ordinal);
            int end = start > 0 ? item.IndexOf(']', start) : 0;
            if (end <= 0)
                return null;
            foreach (string part in item.Substring(start + property.Length, end - start).Split(new[] { "{name" }, StringSplitOptions.None))
            {
                List<string> parent = GetParent(part, "parentWidget:");
                int open = part.IndexOf('\'');
                int close = open >= 0 ? part.IndexOf('\'', open + 1) : 0;
                if (close <= 0)
                    continue;
                list ??= new List<string>();
                string value = part.Substring(open + 1, close - open - 1);
                if (parent != null && parent.Count > 0)
                    value = parent[0] + "_" + value;
                if (!AddDependencies(value, widgets, list))
                    list.Add(value);
            }
            return list;
        }

        private static bool AddDependencies(string dependency, SortedDictionary<string, Widget> widgets, List<string> list)
        {
            if (!widgets.TryGetValue(dependency, out Widget widget))
                return false;
            widget.Dependencies?.ForEach(d => AddDependencies(d, widgets, list));
            if (widget.Parent != null && !dependency.Contains(widget.Parent, StringComparison.Ordinal))
                dependency = widget.Parent + "_" + dependency;
            if (!list.Contains(dependency))
                list.Add(dependency);
            return true;
        }

        private static List<string> GetParent(string item, string property)
        {
            List<string> list = null;
            int start = item.IndexOf(property, StringComparison.Ordinal);
            int end = start > 0 ? item.IndexOf(']', start) : 0;
            if (end <= 0)
                return null;
            foreach (string part in item.Substring(start, end - start).Split(','))
            {
                int open = part.IndexOf('\'');
                int close = open >= 0 ? part.IndexOf('\'', open + 1) : 0;
                if (close == -1)
                    close = part.Length;
                if (close > 0)
                    (list ??= new List<string>()).Add(part.Substring(open + 1, close - open - 1));
            }
            return list;
        }

        /// <summary>Reads descriptions.xml from the app's content root.</summary>
        public static Descriptions LoadDescriptions(string contentRoot)
        {
            return new Descriptions(Path.Combine(contentRoot, "descriptions.xml"));
        }
    }
}
