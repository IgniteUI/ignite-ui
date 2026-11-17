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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.RadioButtonModel"/> model.
	/// </summary>
	public class RadioButtonWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public RadioButtonModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public RadioButtonWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new RadioButtonModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the RadioButton model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public RadioButtonWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public RadioButtonWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public RadioButtonWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/*
		/// <summary>
		/// <see cref="MobileWidgetBase.UseNative"/>
		/// </summary>
		/// <param name="useNative"></param>
		/// <returns></returns>
		public RadioButtonWrapper UseNative(bool useNative)
		{
			this.Model.UseNative = useNative;
			return this;
		}*/

		/// <summary>
		/// <see cref="RadioButtonModel.Text"/>
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public RadioButtonWrapper Text(string text)
		{
			this.Model.Text = text;
			return this;
		}

		/// <summary>
		/// <see cref="RadioButtonModel.Selected"/>
		/// </summary>
		/// <param name="selected"></param>
		/// <returns></returns>
		public RadioButtonWrapper Selected(bool selected)
		{
			this.Model.Selected = selected;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public RadioButtonWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public RadioButtonWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion

		#endregion //Setters (Chaining)

	}
}