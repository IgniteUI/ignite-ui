using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;

namespace Infragistics.ScriptCombiner.Models
{
	/// <summary>
	/// Simple model object for Theme File
	/// </summary>
	public interface ThemeElement
	{

	}

	public class ThemeFile : ThemeElement
	{
		public string FileDest { get; set; }

		public ThemeFile(string _dest)
		{
			this.FileDest = _dest;
		}
	}

	public class ThemeFolder : ThemeElement
	{
		public string Name { get; set; }

		public ThemeFolder(string _name)
		{
			this.Name = _name;
		}
	}
}