using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace ThemeExporter.Models
{
	public class Section
	{
		public string Description { get; set; }
		public Dictionary<string, string> Variables { get; set; }

		public Section(Section section)
		{
			this.Description = section.Description;
			this.Variables = new Dictionary<string, string>(section.Variables);
		}

		public Section()
		{
		}
	}
}