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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.ButtonModel"/> model.
	/// </summary>
	public class ButtonWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ButtonModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public ButtonWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new ButtonModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the Button model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public ButtonWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public ButtonWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Icon"/>
		/// </summary>
		/// <param name="icon"></param>
		/// <returns></returns>
		public ButtonWrapper Icon(string icon)
		{
			this.Model.Icon = icon;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.IconPosition"/>
		/// </summary>
		/// <param name="iconPostion"></param>
		/// <returns></returns>
		public ButtonWrapper IconPosition(string iconPostion)
		{
			this.Model.IconPosition = iconPostion;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Inline"/>
		/// </summary>
		/// <param name="inline"></param>
		/// <returns></returns>
		public ButtonWrapper Inline(bool? inline)
		{
			this.Model.Inline = inline;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Corners"/>
		/// </summary>
		/// <param name="corners"></param>
		/// <returns></returns>
		public ButtonWrapper Corners(bool? corners)
		{
			this.Model.Corners = corners;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Shadow"/>
		/// </summary>
		/// <param name="shadow"></param>
		/// <returns></returns>
		public ButtonWrapper Shadow(bool? shadow)
		{
			this.Model.Shadow = shadow;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.IconShadow"/>
		/// </summary>
		/// <param name="iconShadow"></param>
		/// <returns></returns>
		public ButtonWrapper IconShadow(bool? iconShadow)
		{
			this.Model.IconShadow = iconShadow;
			return this;
		}


		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public ButtonWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.IsSubmitButton"/>
		/// </summary>
		/// <param name="isSubmitButton"></param>
		/// <returns></returns>
		public ButtonWrapper IsSubmitButton(bool isSubmitButton)
		{
			this.Model.IsSubmitButton = isSubmitButton;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Text"/>
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public ButtonWrapper Text(string text)
		{
			this.Model.Text = text;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.UseNative"/>
		/// </summary>
		/// <param name="useNative"></param>
		/// <returns></returns>
		public ButtonWrapper UseNative(bool useNative)
		{
			this.Model.UseNative = useNative;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public ButtonWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public ButtonWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion


		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the Button widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new ButtonRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}