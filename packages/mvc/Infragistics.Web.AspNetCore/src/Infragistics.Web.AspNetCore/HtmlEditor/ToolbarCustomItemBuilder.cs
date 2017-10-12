using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Infragistics.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for models which implement the <see cref="IToolbarItem"/> interface.
	/// </summary>
	public class ToolbarCustomItemBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<IToolbarItem> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ToolbarCustomItemBuilder(List<IToolbarItem> model)
		{
			this.Model = model;
		}
		#endregion

		#region Setters (Chaining)
		/// <summary>
		/// Add toolbar custom item to the model collection.
		/// </summary>
		/// <returns></returns>
		public ToolbarCustomItemWrapper CustomItem()
		{
			ToolbarCustomItemModel item = new ToolbarCustomItemModel();
			this.Model.Add(item);
			return new ToolbarCustomItemWrapper(item);
		}
		#endregion
	}
}