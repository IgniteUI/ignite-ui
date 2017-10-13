using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="CustomToolbarModel"/> model.
	/// </summary>
	public class CustomToolbarWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public CustomToolbarModel Model;
		#endregion

		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public CustomToolbarWrapper(CustomToolbarModel model)
		{
			this.Model = model;
		}

		/// <summary>
		/// Sets the initial state of the toolbar which is expanded ot collapsed.
		/// </summary>
		/// <param name="expanded">The toobar to be expanded or not.</param>
		/// <returns><see cref="CustomToolbarWrapper"/></returns>
		public CustomToolbarWrapper Expanded(bool? expanded)
		{
			this.Model.Expanded = expanded;
			return this;
		}


		/// <summary>
		/// <see cref="CustomToolbarModel.Items"/>
		/// </summary>
		/// <returns><see cref="CustomToolbarWrapper"/></returns>
		public CustomToolbarWrapper Items(Action<ToolbarCustomItemBuilder> builderAction)
		{
			ToolbarCustomItemBuilder builder = new ToolbarCustomItemBuilder(this.Model.Items);
			builderAction(builder);
			return this;
		}
	}
}