using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// 
	/// </summary>
	public class ToolbarCustomItemPropertiesBuilder
	{
		/// <summary>
		/// Gets or sets the model.
		/// </summary>
		/// <value>
		/// The model.
		/// </value>
		public ToolbarCustomItemPropertiesModel Model { set; get; }

		/// <summary>
		/// Initializes a new instance of the <see cref="ToolbarCustomItemPropertiesBuilder"/> class.
		/// </summary>
		/// <param name="properties">The properties.</param>
		public ToolbarCustomItemPropertiesBuilder(ToolbarCustomItemPropertiesModel properties)
		{
			this.Model = properties;
		}

		/// <summary>
		/// Adds the property.
		/// </summary>
		/// <param name="propertyName">Name of the property.</param>
		/// <returns></returns>
		public ToolbarCustomItemPropertiesWrapper AddProperty(string propertyName)
		{
			this.Model[propertyName] = new ToolbarCustomItemPropertyModel();
			return new ToolbarCustomItemPropertiesWrapper(this.Model[propertyName]);
		}
	}
}