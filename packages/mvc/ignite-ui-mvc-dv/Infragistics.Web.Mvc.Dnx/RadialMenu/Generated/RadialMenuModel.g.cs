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
	///class describing radial menu object.
	///</summary>
	public partial class RadialMenuModel
	{
#region Public Properties
		///<summary>
		///Returns or sets the width of the center button content.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonContentWidthProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonContentHeight" />
		public Double? CenterButtonContentWidth
		{
			get
			{
				return GetDouble("centerButtonContentWidth");
			}
			set
			{
				SetDouble("centerButtonContentWidth", value);
			}
		}

		///<summary>
		///Returns or sets the height of the center button content.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonContentHeightProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonContentWidth" />
		public Double? CenterButtonContentHeight
		{
			get
			{
				return GetDouble("centerButtonContentHeight");
			}
			set
			{
				SetDouble("centerButtonContentHeight", value);
			}
		}

		///<summary>
		///Returns or sets the background of the center button of the menu when the IsOpen property is false.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFillProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		public string CenterButtonClosedFill
		{
			get
			{
				return GetJSLiteral("centerButtonClosedFill");
			}
			set
			{
				SetBrush("centerButtonClosedFill", value);
			}
		}

		///<summary>
		///Returns or sets the brush used for the outline of the ring of the center button when the IsOpen property is false.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStrokeProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThickness" />
		public string CenterButtonClosedStroke
		{
			get
			{
				return GetJSLiteral("centerButtonClosedStroke");
			}
			set
			{
				SetBrush("centerButtonClosedStroke", value);
			}
		}

		///<summary>
		///Returns or sets the background of the center button of the menu when the IsOpen property is true.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFillProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStroke" />
		public string CenterButtonFill
		{
			get
			{
				return GetJSLiteral("centerButtonFill");
			}
			set
			{
				SetBrush("centerButtonFill", value);
			}
		}

		///<summary>
		///Returns or sets the background of the center button of the menu when under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFillProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStroke" />
		public string CenterButtonHotTrackFill
		{
			get
			{
				return GetJSLiteral("centerButtonHotTrackFill");
			}
			set
			{
				SetBrush("centerButtonHotTrackFill", value);
			}
		}

		///<summary>
		///Returns or sets the brush used for the outline of the ring of the center button when under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStrokeProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThickness" />
		public string CenterButtonHotTrackStroke
		{
			get
			{
				return GetJSLiteral("centerButtonHotTrackStroke");
			}
			set
			{
				SetBrush("centerButtonHotTrackStroke", value);
			}
		}

		///<summary>
		///Returns or sets the brush used for the outline of the ring of the center button when the IsOpen is true.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThickness" />
		public string CenterButtonStroke
		{
			get
			{
				return GetJSLiteral("centerButtonStroke");
			}
			set
			{
				SetBrush("centerButtonStroke", value);
			}
		}

		///<summary>
		///Returns or sets the width of the outline of the inner rings of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThicknessProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThickness" />
		public Double? CenterButtonStrokeThickness
		{
			get
			{
				return GetDouble("centerButtonStrokeThickness");
			}
			set
			{
				SetDouble("centerButtonStrokeThickness", value);
			}
		}

		///<summary>
		///The font for the control
		///</summary>
		public string Font
		{
			get
			{
				return GetString("font");
			}
			set
			{
				SetString("font", value);
			}
		}

		///<summary>
		///Returns or sets a boolean indicating whether the items of the menu are currently displayed. When closed, only the center button is rendered.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.IsOpenProperty" />
		///<seealso cref="E:Infragistics.Controls.Menus.XamRadialMenu.Opened" />
		///<seealso cref="E:Infragistics.Controls.Menus.XamRadialMenu.Closed" />
		public bool? IsOpen
		{
			get
			{
				return GetBool("isOpen");
			}
			set
			{
				SetBool("isOpen", value);
			}
		}

		///<summary>
		///Returns or sets the brush for the backing of the radial menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.MenuBackgroundProperty" />
		public string MenuBackground
		{
			get
			{
				return GetJSLiteral("menuBackground");
			}
			set
			{
				SetBrush("menuBackground", value);
			}
		}

		///<summary>
		///Returns or sets the duration of the animation performed when the IsOpen property is changed.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.MenuItemOpenCloseAnimationDurationProperty" />
		public Int32? MenuItemOpenCloseAnimationDuration
		{
			get
			{
				return GetInt("menuItemOpenCloseAnimationDuration");
			}
			set
			{
				SetInt("menuItemOpenCloseAnimationDuration", value);
			}
		}

		///<summary>
		///Returns or sets the duration of the animation performed when the IsOpen property is changed.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.MenuOpenCloseAnimationDurationProperty" />
		public Int32? MenuOpenCloseAnimationDuration
		{
			get
			{
				return GetInt("menuOpenCloseAnimationDuration");
			}
			set
			{
				SetInt("menuOpenCloseAnimationDuration", value);
			}
		}

		///<summary>
		///Returns or sets the minimum number of wedges displayed by the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.MinWedgeCountProperty" />
		public Int32? MinWedgeCount
		{
			get
			{
				return GetInt("minWedgeCount");
			}
			set
			{
				SetInt("minWedgeCount", value);
			}
		}

		///<summary>
		///Returns or sets the background of the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingFillProperty" />
		public string OuterRingFill
		{
			get
			{
				return GetJSLiteral("outerRingFill");
			}
			set
			{
				SetBrush("outerRingFill", value);
			}
		}

		///<summary>
		///Returns or sets the thickness of the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingThicknessProperty" />
		public Double? OuterRingThickness
		{
			get
			{
				return GetDouble("outerRingThickness");
			}
			set
			{
				SetDouble("outerRingThickness", value);
			}
		}

		///<summary>
		///Returns or sets the brush used for the outline of the outer ring.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingStrokeProperty" />
		public string OuterRingStroke
		{
			get
			{
				return GetJSLiteral("outerRingStroke");
			}
			set
			{
				SetBrush("outerRingStroke", value);
			}
		}

		///<summary>
		///Returns or sets the width of the outline of the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingStrokeThicknessProperty" />
		public Double? OuterRingStrokeThickness
		{
			get
			{
				return GetDouble("outerRingStrokeThickness");
			}
			set
			{
				SetDouble("outerRingStrokeThickness", value);
			}
		}

		///<summary>
		///Returns or sets the starting angle of the items in degrees.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.RotationInDegreesProperty" />
		public Double? RotationInDegrees
		{
			get
			{
				return GetDouble("rotationInDegrees");
			}
			set
			{
				SetDouble("rotationInDegrees", value);
			}
		}

		///<summary>
		///Returns or sets the starting angle of the items expressed as the percentage of the width of a single wedge/slice.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.RotationAsPercentageOfWedgeProperty" />
		public Double? RotationAsPercentageOfWedge
		{
			get
			{
				return GetDouble("rotationAsPercentageOfWedge");
			}
			set
			{
				SetDouble("rotationAsPercentageOfWedge", value);
			}
		}

		///<summary>
		///Returns or sets the amount of padding around each wedge in degrees.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.WedgePaddingInDegreesProperty" />
		public Double? WedgePaddingInDegrees
		{
			get
			{
				return GetDouble("wedgePaddingInDegrees");
			}
			set
			{
				SetDouble("wedgePaddingInDegrees", value);
			}
		}

		public Double? PixelScalingRatio
		{
			get
			{
				return GetDouble("pixelScalingRatio");
			}
			set
			{
				SetDouble("pixelScalingRatio", value);
			}
		}

#endregion
	}
}
