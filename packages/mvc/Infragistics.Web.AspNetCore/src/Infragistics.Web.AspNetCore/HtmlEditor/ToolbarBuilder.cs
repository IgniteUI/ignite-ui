using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="ToolbarFormattingModel"/> model.
	/// </summary>
	public class ToolbarBuilder
	{
        #region Public properties
        /// <summary>
        /// A reference to the model for this builder.
        /// </summary>
        public List<IToolbarModel> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ToolbarBuilder(List<IToolbarModel> model)
		{
			this.Model = model;
		}
		#endregion 

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="ToolbarFormattingModel"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public ToolbarFormattingWrapper FormattingToolbarSettings()
		{
            ToolbarFormattingModel item = new ToolbarFormattingModel();
			this.Model.Add(item);
			return new ToolbarFormattingWrapper(item);
		}

		/// <summary>
		/// Adds a new <see cref="ToolbarTextModel"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public ToolbarTextWrapper TextToolbarSettings()
		{
            ToolbarTextModel item = new ToolbarTextModel();
			this.Model.Add(item);
			return new ToolbarTextWrapper(item);
		}

		/// <summary>
		/// Adds a new <see cref="ToolbarInsertObjectModel"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper InsertObjectToolbarSettings()
		{
            ToolbarInsertObjectModel item = new ToolbarInsertObjectModel();
			this.Model.Add(item);
			return new ToolbarInsertObjectWrapper(item);
		}

		/// <summary>
		/// Adds a new <see cref="ToolbarCopyPasteModel"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public ToolbarCopyPasteWrapper CopyPasteToolbarSettings()
		{
            ToolbarCopyPasteModel item = new ToolbarCopyPasteModel();
			this.Model.Add(item);
			return new ToolbarCopyPasteWrapper(item);
		}

		/// <summary>
		/// Adds a new <see cref="CustomToolbarModel"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public CustomToolbarWrapper CustomToolbar(string toolbarName)
		{
			CustomToolbarModel item = new CustomToolbarModel(toolbarName, toolbarName);
			this.Model.Add(item);
			return new CustomToolbarWrapper(item);
		}

        /// <summary>
        /// Adds the custom toolbar.
        /// </summary>
        /// <param name="toolbarName">Name of the toolbar.</param>
        /// <param name="displayName">The display name.</param>
        /// <returns></returns>
        public CustomToolbarWrapper CustomToolbar(string toolbarName, string displayName)
        {
            CustomToolbarModel item = new CustomToolbarModel(toolbarName, displayName);
            this.Model.Add(item);
            return new CustomToolbarWrapper(item);
        }

		#endregion
	}
}