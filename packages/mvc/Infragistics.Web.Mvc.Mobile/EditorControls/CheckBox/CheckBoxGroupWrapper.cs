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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.CheckBoxGroupModel"/> model.
	/// </summary>
	public class CheckBoxGroupWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public CheckBoxGroupModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public CheckBoxGroupWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new CheckBoxGroupModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Creates a list of checkboxes for this group
		/// </summary>
		/// <param name="itemsBuilder"></param>
		/// <returns></returns>
		public CheckBoxGroupWrapper Items(Action<CheckBoxModelsBuilder> itemsBuilder)
		{
			var b = new CheckBoxModelsBuilder();
			itemsBuilder(b);
			this.Model.Items = b.GroupItems;
			return this;
		}

		/// <summary>
		/// Gets/sets the ID of the CheckBoxGroup model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public CheckBoxGroupWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public CheckBoxGroupWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public CheckBoxGroupWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="CheckBoxGroupModel.Horizontal"/>
		/// </summary>
		/// <param name="horizontal"></param>
		/// <returns></returns>
		public CheckBoxGroupWrapper Horizontal(bool horizontal)
		{
			this.Model.Horizontal = horizontal;
			return this;
		}

		/// <summary>
		/// <see cref="CheckBoxGroupModel.Text"/>
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public CheckBoxGroupWrapper Text(string text)
		{
			this.Model.Text = text;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public CheckBoxGroupWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the CheckBoxGroup widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new CheckBoxGroupRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}