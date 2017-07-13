using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.ScriptCombiner.Models
{
	public class Widget
	{
		#region Props
		public string Name { get; set; }
		public string Label { get; set; }
		public string Parent { get; set; }
		public string Description { get; set; }
		public string Group { get; set; }
		public List<string> Dependancies { get; set; }
		public List<string> Scripts { get; set; }
		public List<string> Locale { get; set; }
		public List<string> Css { get; set; }
		// priority defined in dv widgets is wrong and messes order of files: do not use it
		//public bool Priority { get; set; }
		public bool Hidden { get; set; }
		public SortedList<string, Widget> Children { get; set; }
		public int Index { get; set; }
		public bool Checked { get; set; }
		#endregion

		#region GetDependencyIDs
		// get list of ids of dependent widgets
		public string GetDependencyIDs()
		{
			int count = this.Dependancies == null ? 0 : this.Dependancies.Count;
			System.Text.StringBuilder list = new System.Text.StringBuilder();
			while (count-- > 0)
			{
				list.Append(this.Dependancies[count]);
				if (count > 0)
					list.Append(',');
			}
			return list.ToString();
		}
		#endregion
	}
}