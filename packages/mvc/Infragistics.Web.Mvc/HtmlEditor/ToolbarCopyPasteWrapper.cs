using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="ToolbarCopyPasteModel"/> model.
	/// </summary>
	public class ToolbarCopyPasteWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ToolbarCopyPasteModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ToolbarCopyPasteWrapper(ToolbarCopyPasteModel model)
		{
			this.Model = model;
		}
		#endregion

		#region Setters (Chaining)
		#region Copy
		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.IsCopy"/>
		/// </summary>
		/// <param name="isCopy"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper IsCopy(bool isCopy)
		{
			this.Model.IsCopy = isCopy;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.CopyButtonTooltip"/>
		/// </summary>
		/// <param name="copyButtonTooltip"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper CopyButtonTooltip(string copyButtonTooltip)
		{
			this.Model.CopyButtonTooltip = copyButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.CopyButtonIcon"/>
		/// </summary>
		/// <param name="copyButtonIcon"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper CopyButtonIcon(string copyButtonIcon)
		{
			this.Model.CopyButtonIcon = copyButtonIcon;
			return this;
		}
		#endregion

		#region Cut
		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.IsCut"/>
		/// </summary>
		/// <param name="isCut"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper IsCut(bool isCut)
		{
			this.Model.IsCut = isCut;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.CutButtonTooltip"/>
		/// </summary>
		/// <param name="cutButtonTooltip"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper CutButtonTooltip(string cutButtonTooltip)
		{
			this.Model.CutButtonTooltip = cutButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.CutButtonIcon"/>
		/// </summary>
		/// <param name="cutButtonIcon"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper CutButtonIcon(string cutButtonIcon)
		{
			this.Model.CutButtonIcon = cutButtonIcon;
			return this;
		}
		#endregion

		#region Paste
		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.IsPaste"/>
		/// </summary>
		/// <param name="isPaste"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper IsPaste(bool isPaste)
		{
			this.Model.IsPaste = isPaste;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.IsPaste"/>
		/// </summary>
		/// <param name="pasteButtonTooltip">The tooltip text.</param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper PasteButtonTooltip(string pasteButtonTooltip)
		{
			this.Model.PasteButtonTooltip = pasteButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.PasteButtonIcon"/>
		/// </summary>
		/// <param name="pasteButtonIcon"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper PasteButtonIcon(string pasteButtonIcon)
		{
			this.Model.PasteButtonIcon = pasteButtonIcon;
			return this;
		}
		#endregion

		#region Undo
		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.IsUndo"/>
		/// </summary>
		/// <param name="isUndo"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper IsUndo(bool isUndo)
		{
			this.Model.IsUndo = isUndo;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.UndoButtonTooltip"/>
		/// </summary>
		/// <param name="undoButtonTooltip"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper UndoButtonTooltip(string undoButtonTooltip)
		{
			this.Model.UndoButtonTooltip = undoButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.UndoButtonIcon"/>
		/// </summary>
		/// <param name="undoButtonIcon"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper UndoButtonIcon(string undoButtonIcon)
		{
			this.Model.UndoButtonIcon = undoButtonIcon;
			return this;
		}
		#endregion

		#region Redo
		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.IsRedo"/>
		/// </summary>
		/// <param name="isRedo"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper IsRedo(bool isRedo)
		{
			this.Model.IsUndo = isRedo;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.RedoButtonTooltip"/>
		/// </summary>
		/// <param name="redoButtonTooltip"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper RedoButtonTooltip(string redoButtonTooltip)
		{
			this.Model.RedoButtonTooltip = redoButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarCopyPasteModel.RedoButtonIcon"/>
		/// </summary>
		/// <param name="redoButtonIcon"></param>
		/// <returns><see cref="ToolbarCopyPasteWrapper"/></returns>
		public ToolbarCopyPasteWrapper RedoButtonIcon(string redoButtonIcon)
		{
			this.Model.RedoButtonIcon = redoButtonIcon;
			return this;
		}
		#endregion
		#endregion
	}
}