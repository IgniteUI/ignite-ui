using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="ToolbarCustomItemPropertyModel"/> model.
	/// </summary>
	public class ToolbarCustomItemPropertiesWrapper
	{
		/// <summary>
		/// Gets or sets the model.
		/// </summary>
		/// <value>
		/// The model.
		/// </value>
		public ToolbarCustomItemPropertyModel Model { set; get; }

		/// <summary>
		/// Initializes a new instance of the <see cref="ToolbarCustomItemPropertiesWrapper"/> class.
		/// </summary>
		/// <param name="model">The model.</param>
		public ToolbarCustomItemPropertiesWrapper(ToolbarCustomItemPropertyModel model)
		{
			this.Model = model;
		}

		/// <summary>
		/// The custom propery value.
		/// </summary>
		/// <param name="value">The value.</param>
		/// <returns>ToolbarCustomItemPropertiesWrapper</returns>
		public ToolbarCustomItemPropertiesWrapper Value(string value)
		{
			this.Model.Value = value;
			return this;
		}

		/// <summary>
		/// The custom propery action.
		/// </summary>
		/// <param name="action">The action.</param>
		/// <returns>ToolbarCustomItemPropertiesWrapper</returns>
		public ToolbarCustomItemPropertiesWrapper Action(string action)
		{
			this.Model.Action = action;
			return this;
		}
	}
}
