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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.SelectMenuModel"/> model.
	/// </summary>
	public class SelectMenuWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public SelectMenuModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public SelectMenuWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new SelectMenuModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Creates a list of menu items for this select menu
		/// </summary>
		/// <param name="itemsBuilder"></param>
		/// <returns></returns>
		public SelectMenuWrapper Items(Action<SelectMenuItemsBuilder> itemsBuilder)
		{
			var b = new SelectMenuItemsBuilder();
			itemsBuilder(b);
			this.Model.Items = b.MenuItems;
			return this;
		}

		/// <summary>
		/// Gets/sets the ID of the SelectMenu model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public SelectMenuWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public SelectMenuWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.Icon"/>
		/// </summary>
		/// <param name="icon"></param>
		/// <returns></returns>
		public SelectMenuWrapper Icon(string icon)
		{
			this.Model.Icon = icon;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.IconPosition"/>
		/// </summary>
		/// <param name="iconPostion"></param>
		/// <returns></returns>
		public SelectMenuWrapper IconPosition(string iconPostion)
		{
			this.Model.IconPosition = iconPostion;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.Inline"/>
		/// </summary>
		/// <param name="inline"></param>
		/// <returns></returns>
		public SelectMenuWrapper Inline(bool? inline)
		{
			this.Model.Inline = inline;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.Corners"/>
		/// </summary>
		/// <param name="corners"></param>
		/// <returns></returns>
		public SelectMenuWrapper Corners(bool? corners)
		{
			this.Model.Corners = corners;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.Shadow"/>
		/// </summary>
		/// <param name="shadow"></param>
		/// <returns></returns>
		public SelectMenuWrapper Shadow(bool? shadow)
		{
			this.Model.Shadow = shadow;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.IconShadow"/>
		/// </summary>
		/// <param name="iconShadow"></param>
		/// <returns></returns>
		public SelectMenuWrapper IconShadow(bool? iconShadow)
		{
			this.Model.IconShadow = iconShadow;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.OverlayTheme"/>
		/// </summary>
		/// <param name="overlayTheme"></param>
		/// <returns></returns>
		public SelectMenuWrapper OverlayTheme(string overlayTheme)
		{
			this.Model.OverlayTheme = overlayTheme;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.HidePlaceholderMenuItems"/>
		/// </summary>
		/// <param name="hidePlaceholderMenuItems"></param>
		/// <returns></returns>
		public SelectMenuWrapper HidePlaceholderMenuItems(bool? hidePlaceholderMenuItems)
		{
			this.Model.HidePlaceholderMenuItems = hidePlaceholderMenuItems;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.CloseText"/>
		/// </summary>
		/// <param name="closeText"></param>
		/// <returns></returns>
		public SelectMenuWrapper CloseText(string closeText)
		{
			this.Model.CloseText = closeText;
			return this;
		}
			
		/// <summary>
		/// <see cref="SelectMenuModel.NativeMenu"/>
		/// </summary>
		/// <param name="nativeMenu"></param>
		/// <returns></returns>
		public SelectMenuWrapper NativeMenu(bool? nativeMenu)
		{
			this.Model.NativeMenu = nativeMenu;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.PreventFocusZoom"/>
		/// </summary>
		/// <param name="preventFocusZoom"></param>
		/// <returns></returns>
		public SelectMenuWrapper PreventFocusZoom(bool? preventFocusZoom)
		{
			this.Model.PreventFocusZoom = preventFocusZoom;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public SelectMenuWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="SelectMenuModel.Multiple"/>
		/// </summary>
		/// <param name="muliple"></param>
		/// <returns></returns>
		public SelectMenuWrapper Multiple(bool muliple)
		{
			this.Model.Multiple = muliple;
			return this;
		}

		/// <summary>
		/// <see cref="FormWidgetBase.Label"/>
		/// </summary>
		/// <param name="label"></param>
		/// <returns></returns>
		public SelectMenuWrapper Label(string label)
		{
			this.Model.Label = label;
			return this;
		}

		/// <summary>
		/// <see cref="FormWidgetBase.HideLabel"/>
		/// </summary>
		/// <param name="hideLabel"></param>
		/// <returns></returns>
		public SelectMenuWrapper HideLabel(bool hideLabel)
		{
			this.Model.HideLabel = hideLabel;
			return this;
		}

		/// <summary>
		/// <see cref="BaseSliderModel.LabelAlignment"/>
		/// </summary>
		/// <param name="labelAlignment"></param>
		/// <returns></returns>
		public SelectMenuWrapper LabelAlignment(Alignment labelAlignment)
		{
			this.Model.LabelAlignment = labelAlignment;
			return this;
		}

		/// <summary>
		/// <see cref="BaseSliderModel.Disabled"/>
		/// </summary>
		/// <param name="disabled"></param>
		/// <returns></returns>
		public SelectMenuWrapper Disabled(bool disabled)
		{
			this.Model.Disabled = disabled;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.UseNative"/>
		/// </summary>
		/// <param name="useNative"></param>
		/// <returns></returns>
		public SelectMenuWrapper UseNative(bool useNative)
		{
			this.Model.UseNative = useNative;
			return this;
		}			

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public SelectMenuWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the SelectMenu widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new SelectMenuRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}