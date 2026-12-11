using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
#if DNX
using Microsoft.AspNetCore.Mvc;
#else
using System.Web.Mvc;
#endif
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///class describing radial menu item base object.
	///</summary>
	public abstract partial class RadialMenuItemBaseModel
	{
#region Public Properties
		///<summary>
		///Returns or sets a boolean indicating if the children should be rotated to align with the location of this element.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.AutoRotateChildrenProperty" />
		public bool? AutoRotateChildren
		{
			get
			{
				return GetBool("autoRotateChildren");
			}
			set
			{
				SetBool("autoRotateChildren", value);
			}
		}

		///<summary>
		///Returns or sets the brush used for the arc displayed within the tool when checked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.CheckedHighlightBrushProperty" />
		public string CheckedHighlightBrush
		{
			get
			{
				return GetJSLiteral("checkedHighlightBrush");
			}
			set
			{
				SetBrush("checkedHighlightBrush", value);
			}
		}

		///<summary>
		///Returns or sets the foreground for the inner area of the item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.ForegroundProperty" />
		public string Foreground
		{
			get
			{
				return GetJSLiteral("foreground");
			}
			set
			{
				SetBrush("foreground", value);
			}
		}

		///<summary>
		///Returns or sets the brush used for the arc displayed within the tool when hot tracked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.HighlightBrushProperty" />
		public string HighlightBrush
		{
			get
			{
				return GetJSLiteral("highlightBrush");
			}
			set
			{
				SetBrush("highlightBrush", value);
			}
		}

		///<summary>
		///Returns or sets the background of the inner area of the menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaFillProperty" />
		public string InnerAreaFill
		{
			get
			{
				return GetJSLiteral("innerAreaFill");
			}
			set
			{
				SetBrush("innerAreaFill", value);
			}
		}

		///<summary>
		///Returns or sets the brush for the background of the inner area of the menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaHotTrackFillProperty" />
		public string InnerAreaHotTrackFill
		{
			get
			{
				return GetJSLiteral("innerAreaHotTrackFill");
			}
			set
			{
				SetBrush("innerAreaHotTrackFill", value);
			}
		}

		///<summary>
		///Returns or sets the brush for the default border of the inner area for the menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaHotTrackStrokeProperty" />
		public string InnerAreaHotTrackStroke
		{
			get
			{
				return GetJSLiteral("innerAreaHotTrackStroke");
			}
			set
			{
				SetBrush("innerAreaHotTrackStroke", value);
			}
		}

		///<summary>
		///Returns or sets the brush for the default border of the inner area for the menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaStrokeProperty" />
		public string InnerAreaStroke
		{
			get
			{
				return GetJSLiteral("innerAreaStroke");
			}
			set
			{
				SetBrush("innerAreaStroke", value);
			}
		}

		///<summary>
		///Returns or sets the thickness of the border for the inner area for the menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaStrokeThicknessProperty" />
		public Double? InnerAreaStrokeThickness
		{
			get
			{
				return GetDouble("innerAreaStrokeThickness");
			}
			set
			{
				SetDouble("innerAreaStrokeThickness", value);
			}
		}

		///<summary>
		///Returns or sets a boolean indicating whether the item is enabled.
		///</summary>
		public bool? IsEnabled
		{
			get
			{
				return GetBool("isEnabled");
			}
			set
			{
				SetBool("isEnabled", value);
			}
		}

		///<summary>
		///Returns or sets a boolean indicating if a tooltip may be displayed for the item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.IsToolTipEnabledProperty" />
		public bool? IsToolTipEnabled
		{
			get
			{
				return GetBool("isToolTipEnabled");
			}
			set
			{
				SetBool("isToolTipEnabled", value);
			}
		}

		///<summary>
		///Returns or sets the brush for the background of the button within the outer ring for a menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonHotTrackFillProperty" />
		public string OuterRingButtonHotTrackFill
		{
			get
			{
				return GetJSLiteral("outerRingButtonHotTrackFill");
			}
			set
			{
				SetBrush("outerRingButtonHotTrackFill", value);
			}
		}

		///<summary>
		///Returns or sets the foreground of the buttons in the outer ring of the menu that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonHotTrackForegroundProperty" />
		public string OuterRingButtonHotTrackForeground
		{
			get
			{
				return GetJSLiteral("outerRingButtonHotTrackForeground");
			}
			set
			{
				SetBrush("outerRingButtonHotTrackForeground", value);
			}
		}

		///<summary>
		///Returns or sets the brush for the default border of the button within the outer ring for a menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonHotTrackStrokeProperty" />
		public string OuterRingButtonHotTrackStroke
		{
			get
			{
				return GetJSLiteral("outerRingButtonHotTrackStroke");
			}
			set
			{
				SetBrush("outerRingButtonHotTrackStroke", value);
			}
		}

		///<summary>
		///Returns or sets the default background of the button within the outer ring for a menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonFillProperty" />
		public string OuterRingButtonFill
		{
			get
			{
				return GetJSLiteral("outerRingButtonFill");
			}
			set
			{
				SetBrush("outerRingButtonFill", value);
			}
		}

		///<summary>
		///Returns or sets the brush for the foreground of the buttons in the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonForegroundProperty" />
		public string OuterRingButtonForeground
		{
			get
			{
				return GetJSLiteral("outerRingButtonForeground");
			}
			set
			{
				SetBrush("outerRingButtonForeground", value);
			}
		}

		///<summary>
		///Returns or sets the brush for the default border of the button within the outer ring for a menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonStrokeProperty" />
		public string OuterRingButtonStroke
		{
			get
			{
				return GetJSLiteral("outerRingButtonStroke");
			}
			set
			{
				SetBrush("outerRingButtonStroke", value);
			}
		}

		///<summary>
		///Returns or sets the width of the outline of a button in the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonStrokeThicknessProperty" />
		public Double? OuterRingButtonStrokeThickness
		{
			get
			{
				return GetDouble("outerRingButtonStrokeThickness");
			}
			set
			{
				SetDouble("outerRingButtonStrokeThickness", value);
			}
		}

		///<summary>
		///Returns or sets the wedge at which the item should be positioned.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.WedgeIndexProperty" />
		public Int32? WedgeIndex
		{
			get
			{
				return GetInt("wedgeIndex");
			}
			set
			{
				SetInt("wedgeIndex", value);
			}
		}

		///<summary>
		///Returns or sets the number of wedges that the item should occupy.
		///</summary>
		///<exception cref="T:System.ArgumentOutOfRangeException">The WedgeSpan must be 1 or greater.</exception>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.WedgeSpanProperty" />
		public Int32? WedgeSpan
		{
			get
			{
				return GetInt("wedgeSpan");
			}
			set
			{
				SetInt("wedgeSpan", value);
			}
		}

#endregion
	}
}
