using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// 
	/// </summary>
	public interface ICustomProperty
	{
		/// <summary>
		/// Gets or sets the value.
		/// </summary>
		/// <value>
		/// The value.
		/// </value>
		string Value { get; set; }
		/// <summary>
		/// Gets or sets the action.
		/// </summary>
		/// <value>
		/// The action.
		/// </value>
		string Action { get; set; }
	}
}
