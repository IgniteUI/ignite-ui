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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.NavBarItem"/> model.
	/// </summary>
	public class NavBarItemWrapper
	{
		#region Members
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public NavBarItem NavBarItem { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// Create a new NavBarItemWrapper
		/// </summary>
		public NavBarItemWrapper()
		{
			this.NavBarItem = new NavBarItem();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		#region Text
		/// <summary>
		/// Sets the NavBarItem's Text
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public NavBarItemWrapper Text(string text)
		{
			this.NavBarItem.Text = text;
			return this;
		}
		#endregion

		#region Href
		/// <summary>
		/// <see cref="ILinkWidget.NavigateUrl"/>
		/// </summary>
		/// <param name="navigateUrl"></param>
		/// <returns></returns>
		public NavBarItemWrapper NavigateUrl(string navigateUrl)
		{
			this.NavBarItem.NavigateUrl = navigateUrl;
			return this;
		}
		#endregion

		/// <summary>
		/// <see cref="ILinkWidget.Target"/>
		/// </summary>
		/// <param name="target"></param>
		/// <returns></returns>
		public NavBarItemWrapper Target(string target)
		{
			this.NavBarItem.Target = target;
			return this;
		}

		/// <summary>
		/// Sets the NavBarItem's Icon
		/// </summary>
		/// <param name="icon"></param>
		/// <returns></returns>
		public NavBarItemWrapper Icon(string icon)
		{
			this.NavBarItem.Icon = icon;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public NavBarItemWrapper Theme(string theme)
		{
			this.NavBarItem.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="ILinkWidget.ReverseDirection"/>
		/// </summary>
		/// <param name="reverseDirection"></param>
		/// <returns></returns>
		public NavBarItemWrapper ReverseDirection(bool reverseDirection)
		{
			this.NavBarItem.ReverseDirection = reverseDirection;
			return this;
		}

		/// <summary>
		/// <see cref="ILinkWidget.Ajax"/>
		/// </summary>
		/// <param name="ajax"></param>
		/// <returns></returns>
		public NavBarItemWrapper Ajax(bool ajax)
		{
			this.NavBarItem.Ajax = ajax;
			return this;
		}

		/// <summary>
		/// <see cref="ILinkWidget.Prefetch"/>
		/// </summary>
		/// <param name="prefetch"></param>
		/// <returns></returns>
		public NavBarItemWrapper Prefetch(bool prefetch)
		{
			this.NavBarItem.Prefetch = prefetch;
			return this;
		}

		/// <summary>
		/// <see cref="ILinkWidget.DomCache"/>
		/// </summary>
		/// <param name="domCache"></param>
		/// <returns></returns>
		public NavBarItemWrapper DomCache(bool domCache)
		{
			this.NavBarItem.DomCache = domCache;
			return this;
		}

		/// <summary>
		/// <see cref="ILinkWidget.Transition"/>
		/// </summary>
		/// <param name="transition"></param>
		/// <returns></returns>
		public NavBarItemWrapper Transition(string transition)
		{
			this.NavBarItem.Transition = transition;
			return this;
		}

		/// <summary>
		/// <see cref="ILinkWidget.DestinationRelationship"/>
		/// </summary>
		/// <param name="destinationRelationship"></param>
		/// <returns></returns>
		public NavBarItemWrapper DestinationRelationship(string destinationRelationship)
		{
			this.NavBarItem.DestinationRelationship = destinationRelationship;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public NavBarItemWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.NavBarItem.HtmlAttributes = htmlAttributes;
			return this;
		}

		#endregion //Setters (Chaining)
	}
}