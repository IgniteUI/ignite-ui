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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.CheckBoxModel"/> model.
	/// </summary>
	public class CheckBoxWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public CheckBoxModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public CheckBoxWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new CheckBoxModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the CheckBox model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public CheckBoxWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public CheckBoxWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public CheckBoxWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.UseNative"/>
		/// </summary>
		/// <param name="useNative"></param>
		/// <returns></returns>
		public CheckBoxWrapper UseNative(bool useNative)
		{
			this.Model.UseNative = useNative;
			return this;
		}

		/// <summary>
		/// <see cref="CheckBoxModel.Text"/>
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public CheckBoxWrapper Text(string text)
		{
			this.Model.Text = text;
			return this;
		}

		/// <summary>
		/// <see cref="CheckBoxModel.Checked"/>
		/// </summary>
		/// <param name="checkedVal"></param>
		/// <returns></returns>
		public CheckBoxWrapper Checked(bool checkedVal)
		{
			this.Model.Checked = checkedVal;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public CheckBoxWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public CheckBoxWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion


		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the CheckBox widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new CheckBoxRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}