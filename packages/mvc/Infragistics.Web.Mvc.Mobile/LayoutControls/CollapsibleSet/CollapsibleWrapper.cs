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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.CollapsibleModel"/> model.
	/// </summary>
	public class CollapsibleWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public CollapsibleModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public CollapsibleWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new CollapsibleModel(this._helper.ViewContext);
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the CollapsibleSet model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public CollapsibleWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleModel.HeaderText"/>
		/// </summary>
		/// <param name="headerText"></param>
		/// <returns></returns>
		public CollapsibleWrapper HeaderText(string headerText)
		{
			this.Model.HeaderText = headerText;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public CollapsibleWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleModel.ContentTheme"/>
		/// </summary>
		/// <param name="contentTheme"></param>
		/// <returns></returns>
		public CollapsibleWrapper ContentTheme(string contentTheme)
		{
			this.Model.ContentTheme = contentTheme;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleModel.IconPosition"/>
		/// </summary>
		/// <param name="iconPostion"></param>
		/// <returns></returns>
		public CollapsibleWrapper IconPosition(string iconPostion)
		{
			this.Model.IconPosition = iconPostion;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public CollapsibleWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleModel.ExpandCueText"/>
		/// </summary>
		/// <param name="expandCueText"></param>
		/// <returns></returns>
		public CollapsibleWrapper ExpandCueText(string expandCueText)
		{
			this.Model.ExpandCueText = expandCueText;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleModel.CollapseCueText"/>
		/// </summary>
		/// <param name="collapseCueText"></param>
		/// <returns></returns>
		public CollapsibleWrapper CollapseCueText(string collapseCueText)
		{
			this.Model.CollapseCueText = collapseCueText;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleModel.Collapsed"/>
		/// </summary>
		/// <param name="collapsed"></param>
		/// <returns></returns>
		public CollapsibleWrapper Collapsed(bool? collapsed)
		{
			this.Model.Collapsed = collapsed;
			return this;
		}

		#region Introduced in JQM 1.2
		/// <summary>
		/// <see cref="CollapsibleModel.Inset"/> property introduced in JQM 1.2
		/// </summary>
		/// <param name="inset"></param>
		/// <returns></returns>
		public CollapsibleWrapper Inset(bool? inset)
		{
			this.Model.Inset = inset;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleModel.CollapsedIcon"/> property introduced in JQM 1.2
		/// </summary>
		/// <param name="collapsedIcon"></param>
		/// <returns></returns>
		public CollapsibleWrapper CollapsedIcon(string collapsedIcon)
		{
			this.Model.CollapsedIcon = collapsedIcon;
			return this;
		}

		/// <summary>
		/// <see cref="CollapsibleModel.ExpandedIcon"/> property introduced in JQM 1.2
		/// </summary>
		/// <param name="expandedIcon"></param>
		/// <returns></returns>
		public CollapsibleWrapper ExpandedIcon(string expandedIcon)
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
        public CollapsibleWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion
        #endregion //Setters (Chaining)

        #region Public Methods
        /// <summary>
		/// Render the Collapsible widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public CollapsibleModel BeginRender()
		{
			new CollapsibleRenderer(this._helper, this.Model).BeginRender();
			return this.Model;
		}
		/// <summary>
		/// Renders the closing tag for the popup after all content has been written
		/// </summary>
		public MvcHtmlString EndRender()
		{
			return new MvcHtmlString(new CollapsibleRenderer(this._helper, this.Model).EndRender());
		}
		#endregion // Public Methods
	}
}