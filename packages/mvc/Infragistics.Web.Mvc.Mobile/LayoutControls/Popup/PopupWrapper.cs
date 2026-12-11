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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.PopupModel"/> model.
	/// </summary>
	public class PopupWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public PopupModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public PopupWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new PopupModel(this._helper.ViewContext);
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the Popup model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public PopupWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public PopupWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="PopupModel.Corners"/>
		/// </summary>
		/// <param name="corners"></param>
		/// <returns></returns>
		public PopupWrapper Corners(bool? corners)
		{
			this.Model.Corners = corners;
			return this;
		}

		/// <summary>
		/// <see cref="PopupModel.OverlayTheme"/>
		/// </summary>
		/// <param name="overlayTheme"></param>
		/// <returns></returns>
		public PopupWrapper OverlayTheme(string overlayTheme)
		{
			this.Model.OverlayTheme = overlayTheme;
			return this;
		}

		/// <summary>
		/// <see cref="PopupModel.Shadow"/>
		/// </summary>
		/// <param name="shadow"></param>
		/// <returns></returns>
		public PopupWrapper Shadow(bool? shadow)
		{
			this.Model.Shadow = shadow;
			return this;
		}

		/// <summary>
		/// <see cref="PopupModel.Transition"/>
		/// </summary>
		/// <param name="transition"></param>
		/// <returns></returns>
		public PopupWrapper Transition(string transition)
		{
			this.Model.Transition = transition;
			return this;
		}

		/// <summary>
		/// <see cref="PopupModel.PositionTo"/>
		/// </summary>
		/// <param name="positionTo"></param>
		/// <returns></returns>
		public PopupWrapper PositionTo(string positionTo)
		{
			this.Model.PositionTo = positionTo;
			return this;
		}

		/// <summary>
		/// <see cref="PopupModel.Tolerance"/>
		/// </summary>
		/// <param name="commonTolerance"></param>
		/// <returns></returns>
		public PopupWrapper Tolerance(int commonTolerance)
		{
			this.Model.Tolerance = commonTolerance.ToString();
			return this;
		}

		/// <summary>
		/// <see cref="PopupModel.Tolerance"/>
		/// </summary>
		/// <param name="topBottomTolerance"></param>
		/// <param name="rightLeftTolerance"></param>
		/// <returns></returns>
		public PopupWrapper Tolerance(int topBottomTolerance, int rightLeftTolerance)
		{
			this.Model.Tolerance = topBottomTolerance + "," + rightLeftTolerance;
			return this;
		}

		/// <summary>
		/// <see cref="PopupModel.Tolerance"/>
		/// </summary>
		/// <param name="top">The top tolerance</param>
		/// <param name="right">The right tolerance</param>
		/// <param name="bottom">The bottom tolerance</param>
		/// <param name="left">The left tolerance</param>
		/// <returns></returns>
		public PopupWrapper Tolerance(int top, int right, int bottom, int left)
		{
			this.Model.Tolerance = top + "," + right + "," + bottom + "," + left;
			return this;
		}

		/// <summary>
		/// <see cref="PopupModel.History"/>
		/// </summary>
		/// <param name="history"></param>
		/// <returns></returns>
		public PopupWrapper History(bool? history)
		{
			this.Model.History = history;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public PopupWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public PopupWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the Popup widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public PopupModel BeginRender()
		{
			new PopupRenderer(this._helper, this.Model).BeginRender();
			return this.Model;
		}

		/// <summary>
		/// Renders the closing tag for the popup after all content has been written
		/// </summary>
		public MvcHtmlString EndRender()
		{
			return new MvcHtmlString(new PopupRenderer(this._helper, this.Model).EndRender());
		}
		#endregion // Public Methods
	}
}