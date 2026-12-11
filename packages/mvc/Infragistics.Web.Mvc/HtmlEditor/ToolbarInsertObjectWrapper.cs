using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="ToolbarInsertObjectModel"/> model.
	/// </summary>
	public class ToolbarInsertObjectWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ToolbarInsertObjectModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ToolbarInsertObjectWrapper(ToolbarInsertObjectModel model)
		{
			this.Model = model;
		}
		#endregion

		#region Setters (Chaining)
		#region Image
		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.IsImage"/>
		/// </summary>
		/// <param name="isImage"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper IsImage(bool isImage)
		{
			this.Model.IsImage = isImage;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.ImageButtonTooltip"/>
		/// </summary>
		/// <param name="imageButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper ImageButtonTooltip(string imageButtonTooltip)
		{
			this.Model.ImageButtonTooltip = imageButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.ImageButtonIcon"/>
		/// </summary>
		/// <param name="imageButtonIcon"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper ImageButtonIcon(string imageButtonIcon)
		{
			this.Model.ImageButtonIcon = imageButtonIcon;
			return this;
		}
		#endregion

		#region Link
		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.IsLink"/>
		/// </summary>
		/// <param name="isLink"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper IsLink(bool isLink)
		{
			this.Model.IsLink = isLink;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.IsLink"/>
		/// </summary>
		/// <param name="linkButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper LinkButtonTooltip(string linkButtonTooltip)
		{
			this.Model.LinkButtonTooltip = linkButtonTooltip;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.LinkButtonIcon"/>
		/// </summary>
		/// <param name="linkButtonIcon"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper LinkButtonIcon(string linkButtonIcon)
		{
			this.Model.LinkButtonIcon = linkButtonIcon;
			return this;
		}
		#endregion

		#region Table
		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.IsTable"/>
		/// </summary>
		/// <param name="isTable"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper IsTable(bool isTable)
		{
			this.Model.IsTable = isTable;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.TableButtonTooltip"/>
		/// </summary>
		/// <param name="tableButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper TableButtonTooltip(string tableButtonTooltip)
		{
			this.Model.TableButtonTooltip = tableButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.TableButtonIcon"/>
		/// </summary>
		/// <param name="tableButtonIcon"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper TableButtonIcon(string tableButtonIcon)
		{
			this.Model.TableButtonIcon = tableButtonIcon;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.IsAddRow"/>
		/// </summary>
		/// <param name="isAddRow"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper IsAddRow(bool isAddRow)
		{
			this.Model.IsAddRow = isAddRow;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.AddRowButtonTooltip"/>
		/// </summary>
		/// <param name="addRowButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper AddRowButtonTooltip(string addRowButtonTooltip)
		{
			this.Model.AddRowButtonTooltip = addRowButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.AddRowButtonIcon"/>
		/// </summary>
		/// <param name="addRowButtonIcon"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper AddRowButtonIcon(string addRowButtonIcon)
		{
			this.Model.AddRowButtonIcon = addRowButtonIcon;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.IsAddColumn"/>
		/// </summary>
		/// <param name="isAddColumn"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper IsAddColumn(bool isAddColumn)
		{
			this.Model.IsAddColumn = isAddColumn;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.AddColumnButtonTooltip"/>
		/// </summary>
		/// <param name="addColumnButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper AddColumnButtonTooltip(string addColumnButtonTooltip)
		{
			this.Model.AddColumnButtonTooltip = addColumnButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.AddColumnButtonIcon"/>
		/// </summary>
		/// <param name="addColumnButtonIcon"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper AddColumnButtonIcon(string addColumnButtonIcon)
		{
			this.Model.AddColumnButtonIcon = addColumnButtonIcon;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.IsRemoveRow"/>
		/// </summary>
		/// <param name="isRemoveRow"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper IsRemoveRow(bool isRemoveRow)
		{
			this.Model.IsRemoveRow = isRemoveRow;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.RemoveRowButtonTooltip"/>
		/// </summary>
		/// <param name="removeRowButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper RemoveRowButtonTooltip(string removeRowButtonTooltip)
		{
			this.Model.RemoveRowButtonTooltip = removeRowButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.RemoveRowButtonIcon"/>
		/// </summary>
		/// <param name="removeRowButtonIcon"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper RemoveRowButtonIcon(string removeRowButtonIcon)
		{
			this.Model.RemoveRowButtonIcon = removeRowButtonIcon;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.IsRemoveColumn"/>
		/// </summary>
		/// <param name="isRemoveColumn"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper IsRemoveColumn(bool isRemoveColumn)
		{
			this.Model.IsRemoveColumn = isRemoveColumn;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.RemoveColumnButtonTooltip"/>
		/// </summary>
		/// <param name="removeColumnButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper RemoveColumnButtonTooltip(string removeColumnButtonTooltip)
		{
			this.Model.RemoveColumnButtonTooltip = removeColumnButtonTooltip;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarInsertObjectModel.RemoveColumnButtonIcon"/>
		/// </summary>
		/// <param name="removeColumnButtonIcon"></param>
		/// <returns></returns>
		public ToolbarInsertObjectWrapper RemoveColumnButtonIcon(string removeColumnButtonIcon)
		{
			this.Model.RemoveColumnButtonIcon = removeColumnButtonIcon;
			return this;
		}
		#endregion
		#endregion
	}
}