using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="ToolbarFormattingModel"/> model.
	/// </summary>
	public class ToolbarFormattingWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ToolbarFormattingModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ToolbarFormattingWrapper(ToolbarFormattingModel model)
		{
			this.Model = model;
		}
		#endregion

		#region Setters (Chaining)

		#region Justify Left
		/// <summary>
		/// <see cref="ToolbarFormattingModel.IsJustifyLeft"/>
		/// </summary>
		/// <param name="IsJustifyLeft"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper IsJustifyLeft(bool IsJustifyLeft)
		{
			this.Model.IsJustifyLeft = IsJustifyLeft;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarFormattingModel.JustifyLeftButtonTooltip"/>
		/// </summary>
		/// <param name="JustifyLeftButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper JustifyLeftButtonTooltip(string JustifyLeftButtonTooltip)
		{
			this.Model.JustifyLeftButtonTooltip = JustifyLeftButtonTooltip;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarFormattingModel.JustifyLeftButtonIcon"/>
		/// </summary>
		/// <param name="JustifyLeftButtonIcon"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper JustifyLeftButtonIcon(string JustifyLeftButtonIcon)
		{
			this.Model.JustifyLeftButtonIcon = JustifyLeftButtonIcon;
			return this;
		}
		#endregion

		#region Justify Center
		/// <summary>
		/// <see cref="ToolbarFormattingModel.IsJustifyCenter"/>
		/// </summary>
		/// <param name="IsJustifyCenter"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper IsJustifyCenter(bool IsJustifyCenter)
		{
			this.Model.IsJustifyCenter = IsJustifyCenter;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarFormattingModel.JustifyCenterButtonTooltip"/>
		/// </summary>
		/// <param name="JustifyCenterButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper JustifyCenterButtonTooltip(string JustifyCenterButtonTooltip)
		{
			this.Model.JustifyCenterButtonTooltip = JustifyCenterButtonTooltip;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarFormattingModel.JustifyCenterButtonIcon"/>
		/// </summary>
		/// <param name="JustifyCenterButtonIcon"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper JustifyCenterButtonIcon(string JustifyCenterButtonIcon)
		{
			this.Model.JustifyCenterButtonIcon = JustifyCenterButtonIcon;
			return this;
		}
		#endregion

		#region Justify Right
		/// <summary>
		/// <see cref="ToolbarFormattingModel.IsJustifyRight"/>
		/// </summary>
		/// <param name="IsJustifyRight"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper IsJustifyRight(bool IsJustifyRight)
		{
			this.Model.IsJustifyRight = IsJustifyRight;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarFormattingModel.JustifyRightButtonTooltip"/>
		/// </summary>
		/// <param name="JustifyRightButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper JustifyRightButtonTooltip(string JustifyRightButtonTooltip)
		{
			this.Model.JustifyRightButtonTooltip = JustifyRightButtonTooltip;
			return this;
		}
		/// <summary>
		/// <see cref="ToolbarFormattingModel.JustifyRightButtonIcon"/>
		/// </summary>
		/// <param name="JustifyRightButtonIcon"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper JustifyRightButtonIcon(string JustifyRightButtonIcon)
		{
			this.Model.JustifyRightButtonIcon = JustifyRightButtonIcon;
			return this;
		}
		#endregion

		#region Justifyfull
		/// <summary>
		/// <see cref="ToolbarFormattingModel.IsJustifyFull"/>
		/// </summary>
		/// <param name="IsJustifyFull"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper IsJustifyFull(bool IsJustifyFull)
		{
			this.Model.IsJustifyFull = IsJustifyFull;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarFormattingModel.JustifyFullButtonTooltip"/>
		/// </summary>
		/// <param name="JustifyFullButtonTooltip"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper JustifyFullButtonTooltip(string JustifyFullButtonTooltip)
		{
			this.Model.JustifyFullButtonTooltip = JustifyFullButtonTooltip;
			return this;
		}

		/// <summary>
		/// <see cref="ToolbarFormattingModel.JustifyFullButtonIcon"/>
		/// </summary>
		/// <param name="JustifyFullButtonIcon"></param>
		/// <returns></returns>
		public ToolbarFormattingWrapper JustifyFullButtonIcon(string JustifyFullButtonIcon)
		{
			this.Model.JustifyFullButtonIcon = JustifyFullButtonIcon;
			return this;
		}
		#endregion

		#endregion
	}
}