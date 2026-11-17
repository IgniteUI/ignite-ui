using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using System.Web;

namespace ThemeExporter.Models
{
	public class LessFile
	{
		public Dictionary<string, Section> Sections { get; set; }

		public String title { get; set; }

		private Dictionary<string, string> defaultSectionDescriptions = new Dictionary<string, string>()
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
			{ "Type", "Control overall type styles for the theme" }
		};

		public LessFile(string pathName)
		{
			string line, currentSectionName = "Other";
			Match match;

			Regex titlePattern = new Regex(@"^(//\s*)(\w+)");
			Regex sectionNamePattern = new Regex(@"^(//\s?==)\s*(\w+)");// can be "//== Colors" or "// == Colors"
			Regex sectionDescriptionPattern = new Regex(@"^(//\s?##)\s*(.*)");// can be "//## Gray and brand colors for use across Bootstrap."
			Regex variablePattern = new Regex(@"^(@\w[\w-]*):\s*([^;]*);+?");//"@gray-darker:            lighten(#000, 13.5%); // #222"
			this.Sections = new Dictionary<string, Section>();

			using (System.IO.StreamReader file = new System.IO.StreamReader(pathName))
			{

				//read titles
				line = file.ReadLine();
				match = titlePattern.Match(line);
				this.title = match.Groups[2].Value;

				//if there is no title of the file we should start reading again to retain the correct section titles
				if (String.IsNullOrEmpty(this.title))
				{
					file.DiscardBufferedData();
					file.BaseStream.Seek(0, System.IO.SeekOrigin.Begin);
					file.BaseStream.Position = 0;
				}

				while ((line = file.ReadLine()) != null)
				{
					if (sectionNamePattern.IsMatch(line))
					{
						match = sectionNamePattern.Match(line);
						currentSectionName = match.Groups[2].Value;
						this.Sections.Add(currentSectionName, new Section());
						this.Sections[currentSectionName].Variables = new Dictionary<string, string>();
						continue;
					}
					if (sectionDescriptionPattern.IsMatch(line))
					{
						match = sectionDescriptionPattern.Match(line);
						if (!this.Sections.ContainsKey(currentSectionName))
						{
							this.Sections.Add(currentSectionName, new Section());
							this.Sections[currentSectionName].Variables = new Dictionary<string, string>();
						}
						this.Sections[currentSectionName].Description = match.Groups[2].Value;
						continue;
					}
					if (variablePattern.IsMatch(line))
					{
						match = variablePattern.Match(line);
						if (!this.Sections.ContainsKey(currentSectionName))
						{
							this.Sections.Add(currentSectionName, new Section());
							this.Sections[currentSectionName].Variables = new Dictionary<string, string>();
						}
						if (!this.Sections[currentSectionName].Variables.ContainsKey(match.Groups[1].Value))
						{
							this.Sections[currentSectionName].Variables.Add(match.Groups[1].Value, match.Groups[2].Value);
						}
						else
						{
							this.Sections[currentSectionName].Variables[match.Groups[1].Value] = match.Groups[2].Value;
						}

						continue;
					}
				}
			}
			this.FillEmptySectionDescriptions();
		}

		public LessFile(LessFile firstFile, LessFile secondFile)
		{
			this.Sections = new Dictionary<string, Section>();

			this.Sections = new Dictionary<string, Section>(firstFile.Sections);

			Dictionary<string, Section> secondFileCopy = new Dictionary<string, Section>(secondFile.Sections);

			//set variable with the new value if the same is used in previous section
			// and removes it from secondFile.Sections
			// and add the not already existing vars
			string sectionName;
			foreach (var sectionKey in secondFile.Sections.Keys.ToList())
			{
				foreach (var variableKey in secondFile.Sections[sectionKey].Variables.Keys.ToList())
				{
					sectionName = SetExistingVariable(variableKey, secondFile.Sections[sectionKey].Variables[variableKey]);
					if (sectionName != "")
					{
						secondFileCopy[sectionKey].Variables.Remove(variableKey);
					}
				}
			}

			foreach (var section in secondFile.Sections)
			{
				if (!this.Sections.ContainsKey(section.Key))
				{
					this.Sections.Add(section.Key, new Section(secondFileCopy[section.Key]));
				}
				else
				{
					this.Sections[section.Key].Description = section.Value.Description;
					foreach (var variable in section.Value.Variables)
					{
						if (SetExistingVariable(variable.Key, variable.Value) != "")
						{
						}
						else if (!this.Sections[section.Key].Variables.ContainsKey(variable.Key))
						{
							this.Sections[section.Key].Variables.Add(variable.Key, variable.Value);
						}
						else
						{
							this.Sections[section.Key].Variables[variable.Key] = variable.Value;
						}
					}
					
				}
			}

			this.FillEmptySectionDescriptions();
		}

		private string SetExistingVariable(string variableName, string variableValue)
		{
			foreach (var section in this.Sections)
			{
				foreach(var variable in section.Value.Variables)
				{
					if (variable.Key == variableName)
					{
						this.Sections[section.Key].Variables[variable.Key] = variableValue;
						return section.Key;
					}
				}
			}
			return "";
		}

		private void FillEmptySectionDescriptions()
		{
			foreach (var section in this.Sections)
			{
				if (string.IsNullOrEmpty(section.Value.Description))
				{
					if (defaultSectionDescriptions.ContainsKey(section.Key))
					{
						section.Value.Description = defaultSectionDescriptions[section.Key];
					}
					else
					{
						section.Value.Description = "Define styles";
					}
					
				}
			}
		}
	}
}