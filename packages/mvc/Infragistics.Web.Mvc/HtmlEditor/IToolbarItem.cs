using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// 
	/// </summary>
	public interface IToolbarItem
	{
		/// <summary>
		/// Get the toolbar item type.
		/// </summary>
		ToolbarItemType Type { get; set; }

		/// <summary>
		/// Set or get toolbar item name.
		/// </summary>
		string Name { get; set; }
	}
}
