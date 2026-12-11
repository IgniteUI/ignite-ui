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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.LinkModel"/> model.
	/// </summary>
	public class LinkWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public LinkModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public LinkWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new LinkModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the Link model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public LinkWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		#region Href
		/// <summary>
		/// <see cref="LinkModel.NavigateUrl"/>
		/// </summary>
		/// <param name="navigateUrl"></param>
		/// <returns></returns>
		public LinkWrapper NavigateUrl(string navigateUrl)
		{
			this.Model.NavigateUrl = navigateUrl;
			return this;
		}
		#endregion

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public LinkWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Icon"/>
		/// </summary>
		/// <param name="icon"></param>
		/// <returns></returns>
		public LinkWrapper Icon(string icon)
		{
			this.Model.Icon = icon;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.IconPosition"/>
		/// </summary>
		/// <param name="iconPostion"></param>
		/// <returns></returns>
		public LinkWrapper IconPosition(string iconPostion)
		{
			this.Model.IconPosition = iconPostion;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Inline"/>
		/// </summary>
		/// <param name="inline"></param>
		/// <returns></returns>
		public LinkWrapper Inline(bool? inline)
		{
			this.Model.Inline = inline;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Corners"/>
		/// </summary>
		/// <param name="corners"></param>
		/// <returns></returns>
		public LinkWrapper Corners(bool? corners)
		{
			this.Model.Corners = corners;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Shadow"/>
		/// </summary>
		/// <param name="shadow"></param>
		/// <returns></returns>
		public LinkWrapper Shadow(bool? shadow)
		{
			this.Model.Shadow = shadow;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.IconShadow"/>
		/// </summary>
		/// <param name="iconShadow"></param>
		/// <returns></returns>
		public LinkWrapper IconShadow(bool? iconShadow)
		{
			this.Model.IconShadow = iconShadow;
			return this;
		}


		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public LinkWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="ButtonModel.Text"/>
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public LinkWrapper Text(string text)
		{
			this.Model.Text = text;
			return this;
		}

		/// <summary>
		/// <see cref="LinkModel.Target"/>
		/// </summary>
		/// <param name="target"></param>
		/// <returns></returns>
		public LinkWrapper Target(string target)
		{
			this.Model.Target = target;
			return this;
		}

		/// <summary>
		/// <see cref="LinkModel.ReverseDirection"/>
		/// </summary>
		/// <param name="reverseDirection"></param>
		/// <returns></returns>
		public LinkWrapper ReverseDirection(bool reverseDirection)
		{
			this.Model.ReverseDirection = reverseDirection;
			return this;
		}

		/// <summary>
		/// <see cref="LinkModel.Ajax"/>
		/// </summary>
		/// <param name="ajax"></param>
		/// <returns></returns>
		public LinkWrapper Ajax(bool ajax)
		{
			this.Model.Ajax = ajax;
			return this;
		}

		/// <summary>
		/// <see cref="LinkModel.Prefetch"/>
		/// </summary>
		/// <param name="prefetch"></param>
		/// <returns></returns>
		public LinkWrapper Prefetch(bool prefetch)
		{
			this.Model.Prefetch = prefetch;
			return this;
		}

		/// <summary>
		/// <see cref="LinkModel.DomCache"/>
		/// </summary>
		/// <param name="domCache"></param>
		/// <returns></returns>
		public LinkWrapper DomCache(bool domCache)
		{
			this.Model.DomCache = domCache;
			return this;
		}

		/// <summary>
		/// <see cref="LinkModel.Transition"/>
		/// </summary>
		/// <param name="transition"></param>
		/// <returns></returns>
		public LinkWrapper Transition(string transition)
		{
			this.Model.Transition = transition;
			return this;
		}

		/// <summary>
		/// <see cref="LinkModel.DestinationRelationship"/>
		/// </summary>
		/// <param name="destinationRelationship"></param>
		/// <returns></returns>
		public LinkWrapper DestinationRelationship(string destinationRelationship)
		{
			this.Model.DestinationRelationship = destinationRelationship;
			return this;
		}

		/// <summary>
		/// <see cref="LinkModel.RenderMode"/>
		/// </summary>
		/// <param name="renderMode"></param>
		/// <returns></returns>
		public LinkWrapper RenderMode(LinkRenderMode renderMode)
		{
			this.Model.RenderMode = renderMode;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public LinkWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public LinkWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the Link widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new LinkRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}