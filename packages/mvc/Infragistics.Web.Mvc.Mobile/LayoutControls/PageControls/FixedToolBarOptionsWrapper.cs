#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.FixedToolBarOptionsModel"/> model.
	/// </summary>
	public class FixedToolBarOptionsWrapper
	{
		#region Members
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public FixedToolBarOptionsModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// Creates a new FixedToolBarOptionsWrapper
		/// </summary>
		public FixedToolBarOptionsWrapper()
		{
			this.Model = new FixedToolBarOptionsModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// <see cref="FixedToolBarOptionsModel.VisibleOnPageShow"/>
		/// </summary>
		/// <param name="visibleOnPageShow"></param>
		/// <returns></returns>
		public FixedToolBarOptionsWrapper VisibleOnPageShow(bool? visibleOnPageShow)
		{
			this.Model.VisibleOnPageShow = visibleOnPageShow;
			return this;
		}

		/// <summary>
		/// <see cref="FixedToolBarOptionsModel.DisablePageZoom"/>
		/// </summary>
		/// <param name="disablePageZoom"></param>
		/// <returns></returns>
		public FixedToolBarOptionsWrapper DisablePageZoom(bool? disablePageZoom)
		{
			this.Model.DisablePageZoom = disablePageZoom;
			return this;
		}

		/// <summary>
		/// <see cref="FixedToolBarOptionsModel.TapToggle"/>
		/// </summary>
		/// <param name="tapToggle"></param>
		/// <returns></returns>
		public FixedToolBarOptionsWrapper TapToggle(bool? tapToggle)
		{
			this.Model.TapToggle = tapToggle;
			return this;
		}

		/// <summary>
		/// <see cref="FixedToolBarOptionsModel.Transition"/>
		/// </summary>
		/// <param name="transition"></param>
		/// <returns></returns>
		public FixedToolBarOptionsWrapper Transition(string transition)
		{
			this.Model.Transition = transition;
			return this;
		}

		/// <summary>
		/// <see cref="FixedToolBarOptionsModel.UpdatePagePadding"/>
		/// </summary>
		/// <param name="updatePagePadding"></param>
		/// <returns></returns>
		public FixedToolBarOptionsWrapper UpdatePagePadding(bool? updatePagePadding)
		{
			this.Model.UpdatePagePadding = updatePagePadding;
			return this;
		}

		/// <summary>
		/// <see cref="FixedToolBarOptionsModel.FullScreen"/>
		/// </summary>
		/// <param name="fullScreen"></param>
		/// <returns></returns>
		public FixedToolBarOptionsWrapper FullScreen(bool? fullScreen)
		{
			this.Model.FullScreen = fullScreen;
			return this;
		}

		/// <summary>
		/// <see cref="FixedToolBarOptionsModel.Fixed"/>
		/// </summary>
		/// <param name="isFixed"></param>
		/// <returns></returns>
		public FixedToolBarOptionsWrapper Fixed(bool isFixed)
		{
			this.Model.Fixed = isFixed;
			return this;
		}
		
		/// <summary>
		/// <see cref="FixedToolBarOptionsModel.TapToggleBlacklist"/>
		/// </summary>
		/// <param name="tapToggleBlacklist"></param>
		/// <returns></returns>
		public FixedToolBarOptionsWrapper TapToggleBlacklist(string tapToggleBlacklist)
		{
			this.Model.TapToggleBlacklist = tapToggleBlacklist;
			return this;
		}
		/// <summary>
		/// <see cref="FixedToolBarOptionsModel.HideDuringFocus"/>
		/// </summary>
		/// <param name="hideDuringFocus"></param>
		/// <returns></returns>
		public FixedToolBarOptionsWrapper HideDuringFocus(string hideDuringFocus)
		{
			this.Model.HideDuringFocus = hideDuringFocus;
			return this;
		}

		#endregion //Setters (Chaining)

	}
}