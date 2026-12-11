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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.RadioButtonGroupModel"/> model.
	/// </summary>
	public class RadioButtonGroupWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public RadioButtonGroupModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public RadioButtonGroupWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new RadioButtonGroupModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Creates a list of radio buttons for this group
		/// </summary>
		/// <param name="itemsBuilder"></param>
		/// <returns></returns>
		public RadioButtonGroupWrapper Items(Action<RadioButtonModelsBuilder> itemsBuilder)
		{
			var b = new RadioButtonModelsBuilder();
			itemsBuilder(b);
			this.Model.Items = b.GroupItems;
			return this;
		}

		/// <summary>
		/// Gets/sets the ID of the RadioButtonGroup model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public RadioButtonGroupWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public RadioButtonGroupWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public RadioButtonGroupWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="RadioButtonGroupModel.Horizontal"/>
		/// </summary>
		/// <param name="horizontal"></param>
		/// <returns></returns>
		public RadioButtonGroupWrapper Horizontal(bool horizontal)
		{
			this.Model.Horizontal = horizontal;
			return this;
		}

		/// <summary>
		/// <see cref="RadioButtonGroupModel.SelectedIndex"/>
		/// </summary>
		/// <param name="selectedIndex"></param>
		/// <returns></returns>
		public RadioButtonGroupWrapper SelectedIndex(int selectedIndex)
		{
			this.Model.SelectedIndex = selectedIndex;
			return this;
		}

		/// <summary>
		/// <see cref="RadioButtonGroupModel.Text"/>
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public RadioButtonGroupWrapper Text(string text)
		{
			this.Model.Text = text;
			return this;
		}

		/// <summary>
		/// <see cref="RadioButtonGroupModel.UseNative"/>
		/// </summary>
		/// <param name="useNative"></param>
		/// <returns></returns>
		public RadioButtonGroupWrapper UseNative(bool useNative)
		{
			this.Model.UseNative = useNative;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public RadioButtonGroupWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the RadioButtonGroup widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new RadioButtonGroupRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}