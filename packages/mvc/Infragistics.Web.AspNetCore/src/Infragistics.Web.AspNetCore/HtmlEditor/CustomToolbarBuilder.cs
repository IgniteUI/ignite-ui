using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// 
	/// </summary>
	public class CustomToolbarBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<IToolbarModel> Model { get; set; }
		#endregion

		/// <summary>
		/// Initializes a new instance of the <see cref="CustomToolbarBuilder"/> class.
		/// </summary>
		/// <param name="model">The model.</param>
		public CustomToolbarBuilder(List<IToolbarModel> model)
		{
			this.Model = model;
		}

		/// <summary>
		/// Adds the toolbar.
		/// </summary>
		/// <param name="toolbarName">Name of the toolbar.</param>
		/// <returns>Returns <see cref="CustomToolbarWrapper"/></returns>
		public CustomToolbarWrapper AddToolbar(string toolbarName)
		{
			CustomToolbarModel item = new CustomToolbarModel(toolbarName, toolbarName);
			this.Model.Add(item);
			return new CustomToolbarWrapper(item);
		}

        /// <summary>
        /// Adds the toolbar.
        /// </summary>
        /// <param name="toolbarName">Name of the toolbar.</param>
        /// <param name="displayName">The display name.</param>
        /// <returns></returns>
        public CustomToolbarWrapper AddToolbar(string toolbarName, string displayName)
        {
            CustomToolbarModel item = new CustomToolbarModel(toolbarName, displayName);
            this.Model.Add(item);
            return new CustomToolbarWrapper(item);
        }
	}
}
