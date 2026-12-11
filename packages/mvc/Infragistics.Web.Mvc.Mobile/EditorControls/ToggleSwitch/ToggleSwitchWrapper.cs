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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.ToggleSwitchModel"/> model.
	/// </summary>
	public class ToggleSwitchWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ToggleSwitchModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public ToggleSwitchWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new ToggleSwitchModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)


		/// <summary>
		/// Gets/sets the ID of the ToggleSwitch model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="ToggleSwitchModel.OnText"/>
		/// </summary>
		/// <param name="onText"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper OnText(string onText)
		{
			this.Model.OnText = onText;
			return this;
		}

		/// <summary>
		/// <see cref="ToggleSwitchModel.OffText"/>
		/// </summary>
		/// <param name="offText"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper OffText(string offText)
		{
			this.Model.OffText = offText;
			return this;
		}

		/// <summary>
		/// <see cref="BaseSliderModel.LabelAlignment"/>
		/// </summary>
		/// <param name="labelAlignment"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper LabelAlignment(Alignment labelAlignment)
		{
			this.Model.LabelAlignment = labelAlignment;
			return this;
		}

		/// <summary>
		/// <see cref="FormWidgetBase.Label"/>
		/// </summary>
		/// <param name="label"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper Label(string label)
		{
			this.Model.Label = label;
			return this;
		}

		/// <summary>
		/// <see cref="ToggleSwitchModel.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// <see cref="FormWidgetBase.HideLabel"/>
		/// </summary>
		/// <param name="hideLabel"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper HideLabel(bool hideLabel)
		{
			this.Model.HideLabel = hideLabel;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="BaseSliderModel.TrackTheme"/>
		/// </summary>
		/// <param name="trackTheme"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper TrackTheme(string trackTheme)
		{
			this.Model.TrackTheme = trackTheme;
			return this;
		}

		/// <summary>
		/// <see cref="BaseSliderModel.Disabled"/>
		/// </summary>
		/// <param name="disabled"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper Disabled(bool? disabled)
		{
			this.Model.Disabled = disabled;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="ToggleSwitchModel.SwitchedState"/>
		/// </summary>
		/// <param name="state"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper SwitchedState(bool? state)
		{
			this.Model.SwitchedState = state;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public ToggleSwitchWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public ToggleSwitchWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the ToggleSwitch widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new ToggleSwitchRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}