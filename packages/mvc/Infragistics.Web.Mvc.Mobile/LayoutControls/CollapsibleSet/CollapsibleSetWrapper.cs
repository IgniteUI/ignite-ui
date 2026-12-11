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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.CollapsibleSetModel"/> model.
	/// </summary>
	public class CollapsibleSetWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public CollapsibleSetModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public CollapsibleSetWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new CollapsibleSetModel(this._helper.ViewContext);
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the CollapsibleSet model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public CollapsibleSetWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public CollapsibleSetWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleSetModel.IconPosition"/>
		/// </summary>
		/// <param name="iconPostion"></param>
		/// <returns></returns>
		public CollapsibleSetWrapper IconPosition(string iconPostion)
		{
			this.Model.IconPosition = iconPostion;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleSetModel.ContentTheme"/>
		/// </summary>
		/// <param name="contentTheme"></param>
		/// <returns></returns>
		public CollapsibleSetWrapper ContentTheme(string contentTheme)
		{
			this.Model.ContentTheme = contentTheme;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleSetModel.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public CollapsibleSetWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		#region Introduced in JQM 1.2
		/// <summary>
		/// <see cref="CollapsibleSetModel.Inset"/> property introduced in JQM 1.2
		/// </summary>
		/// <param name="inset"></param>
		/// <returns></returns>
		public CollapsibleSetWrapper Inset(bool? inset)
		{
			this.Model.Inset = inset;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleSetModel.CollapsedIcon"/> property introduced in JQM 1.2
		/// </summary>
		/// <param name="collapsedIcon"></param>
		/// <returns></returns>
		public CollapsibleSetWrapper CollapsedIcon(string collapsedIcon)
		{
			this.Model.CollapsedIcon = collapsedIcon;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleSetModel.ExpandedIcon"/> property introduced in JQM 1.2
		/// </summary>
		/// <param name="expandedIcon"></param>
		/// <returns></returns>
		public CollapsibleSetWrapper ExpandedIcon(string expandedIcon)
		{
			this.Model.ExpandedIcon = expandedIcon;
			return this;
		}
		#endregion


        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public CollapsibleSetWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion
        #endregion //Setters (Chaining)

        #region Public Methods
        /// <summary>
		/// Render the CollapsibleSet widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public CollapsibleSetModel BeginRender()
		{
			new CollapsibleSetRenderer(this._helper, this.Model).BeginRender();
			return this.Model;
		}
		/// <summary>
		/// Renders the closing tag for the popup after all content has been written
		/// </summary>
		public MvcHtmlString EndRender()
		{
			return new MvcHtmlString(new CollapsibleSetRenderer(this._helper, this.Model).EndRender());
		}
		#endregion // Public Methods
	}
}