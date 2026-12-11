using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Infragistics.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="ToolbarCustomItemModel"/> model.
	/// </summary>
	public class ToolbarCustomItemWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ToolbarCustomItemModel Model;
		#endregion

		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ToolbarCustomItemWrapper(ToolbarCustomItemModel model)
		{
			this.Model = model;
		}

		/// <summary>
		/// The custom item name.
		/// </summary>
		/// <param name="name">The name.</param>
		/// <returns><see cref="ToolbarCustomItemWrapper"/></returns>
		public ToolbarCustomItemWrapper Name(string name)
		{
			this.Model.Name = name;
			return this;
		}

		/// <summary>
		/// The custom item type.
		/// </summary>
		/// <param name="type">The Type.</param>
		/// <returns><see cref="ToolbarCustomItemWrapper"/></returns>
		public ToolbarCustomItemWrapper Type(ToolbarItemType type)
		{
			this.Model.Type = type;
			return this;
		}

		/// <summary>
		/// The custom item handler.
		/// </summary>
		/// <param name="handler">The Handler.</param>
		/// <returns><see cref="ToolbarCustomItemWrapper"/></returns>
		public ToolbarCustomItemWrapper Handler(string handler)
		{
			this.Model.Handler = handler;
			return this;
		}

		/// <summary>
		/// The custom item scope.
		/// </summary>
		/// <param name="scope">The Scope.</param>
		/// <returns><see cref="ToolbarCustomItemWrapper"/></returns>
		public ToolbarCustomItemWrapper Scope(string scope)
		{
			this.Model.Scope = scope;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCustomItemModel.Properties"/>
		/// </summary>
		/// <returns><see cref="ToolbarCustomItemWrapper"/></returns>
		public ToolbarCustomItemWrapper Properties(Action<ToolbarCustomItemPropertiesBuilder> builderAction)
		{
			ToolbarCustomItemPropertiesBuilder builder = new ToolbarCustomItemPropertiesBuilder(this.Model.Properties);
			builderAction(builder);
			return this;
		}
	}
}
