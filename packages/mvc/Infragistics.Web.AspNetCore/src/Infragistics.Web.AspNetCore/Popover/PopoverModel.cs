using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{
	#region PopoverModel
	/// <summary>
	/// Model containing the options for the igPopover widget
	/// </summary>
#if DNX4
	[Serializable]
#endif
	public class PopoverModel : LocalizationBaseModel
	{
		#region Contructors
		/// <summary>
		/// Initializes a new instance of the igPopover Model class.
		/// </summary>
		public PopoverModel()
		{

		}

		public PopoverModel(IHtmlHelper htmlHelper) :
		  base(htmlHelper)
		{

		}
		#endregion Contructors

		#region Properties
		/// <summary>
		/// Sets the ID of the Popover element
		/// </summary>
		public string ID { get; set; }
		/// <summary>
		/// Controls whether the popover will close on blur or not
		/// </summary>
		public bool? CloseOnBlur
		{
			get { return this.GetBool("closeOnBlur"); }
			set { this.SetBool("closeOnBlur", value); }
		}
		/// <summary>
		/// Controls the direction in which the control shows relative to the target element. 
		/// "auto" lets the control show on the side where enough space is available with the priority specified in <see cref="DirectionPriority"/>
		/// </summary>
		public PopoverDirection? Direction
		{
			get { return GetStringEnum<PopoverDirection>("direction"); }
			set { SetStringEnum<PopoverDirection>("direction", value); }
		}
		/// <summary>
		/// Controls the priority in which the control searches for space to show relative to the target element.
		/// This property has effect only if the <see cref="Direction"/> property value is <see cref="PopoverDirection.Auto"/> or unset.
		/// </summary>
		public List<PopoverDirectionPriority> DirectionPriority
		{
			get { return GetIEnumerable<List<PopoverDirectionPriority>>("directionPriority"); }
			set { SetIEnumerable("directionPriority", value); }
		}
		/// <summary>
		/// Controls the position of the tooltip according to the target element. 
		/// "auto" lets the control choose a position depending on available space with the following priority balanced > end > start.
		/// </summary>
		public PopoverPosition? Position
		{
			get { return GetStringEnum<PopoverPosition>("position"); }
			set { SetStringEnum<PopoverPosition>("position", value); }
		}
		/// <summary>
		/// Gets/sets the Width for the popover. 
		/// Leave null for auto. 
		/// </summary>
		public int? Width
		{
			get { return GetInt("width"); }
			set { SetInt("width", value); }
		}
		/// <summary>
		/// Gets/sets the Height for the popover. 
		/// Leave null for auto. 
		/// </summary>
		public int? Height
		{
			get { return GetInt("height"); }
			set { SetInt("height", value); }
		}
		/// <summary>
		///  Defines width the popover won't exceed even if no specific one is set. 
		/// </summary>
		public string MaxWidth
		{
			get { return GetString("maxWidth"); }
			set { SetString("maxWidth", value); }
		}
		/// <summary>
		///  Defines height the popover won't exceed even if no specific one is set. 
		/// </summary>
		public string MaxHeight
		{
			get { return GetString("maxHeight"); }
			set { SetString("maxHeight", value); }
		}
		/// <summary>
		/// Gets/sets the time popover fades in and out when showing/hiding. 
		/// </summary>
		public int? AnimationDuration
		{
			get { return GetInt("animationDuration"); }
			set { SetInt("animationDuration", value); }
		}
		/// <summary>
		/// Defines a contentTemplate for the popover control.
		/// Used especially when selectors are set.
		/// </summary>
		[HtmlAttributeNotBound]
		public string ContentTemplate
		{
			get { return GetString("contentTemplate"); }
			set { SetString("contentTemplate", value); }
		}
		/// <summary>
		/// Defines a headerTemplate for the popover control.
		/// Controls whether the popover renders a functional close button 
		/// and  sets the content for the popover header
		/// </summary>
		[HtmlAttributeNotBound]
		public HeaderTemplate HeaderTemplate
		{
			get { return GetModel<HeaderTemplate>("headerTemplate"); }
			set { SetModel("headerTemplate", value); }
		}
		/// <summary>
		///  A selector indicating which items should show tooltips.
		///  The predefined value is [title].
		/// </summary>
		public string Selectors
		{
			get { return GetString("selectors"); }
			set { SetString("selectors", value); }
		}
		/// <summary>
		/// Sets the event on which the tooltip will be shown.
		/// Predefined values are "mouseenter", "click" and "focus"
		/// </summary>
		public ShowOn? ShowOn
		{
			get { return GetStringEnum<ShowOn>("showOn"); }
			set { SetStringEnum<ShowOn>("showOn", value); }
		}
		/// <summary>
		/// Sets the containment for the popover.
		/// Accepts a jQuery object.
		/// </summary>
		public string Containment
		{
			get { return GetJSLiteral("containment"); }
			set { SetJSLiteral("containment", value); }
		}
		/// <summary>
		/// Sets custom attributes of the container on which the Popover widget will be instantiated.
		/// </summary>
		[HtmlAttributeNotBound]
		public IDictionary<string, object> HtmlAttributes { get; set; }

		/// <summary>
		/// The name of the widget this model will instantiate.
		/// </summary>
		public virtual string WidgetName
		{
			get { return "igPopover"; }
		}

		/// <summary>
		/// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
		/// </summary>
		public virtual string WidgetIdBase
		{
			get { return "Popover"; }
		}
		#endregion Properties
	}
	#endregion PopoverModel
}