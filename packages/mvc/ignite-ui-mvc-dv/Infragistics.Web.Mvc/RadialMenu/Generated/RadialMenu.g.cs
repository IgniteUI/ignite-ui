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
	///wrapper around RadialMenuModel class
	///</summary>
	public partial class RadialMenu<T>
		where T : class
	{
		///<summary>
		///Returns or sets the width of the center button content.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonContentWidthProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonContentHeight" />
		public RadialMenu<T> CenterButtonContentWidth(Double centerButtonContentWidth)
		{
			this.Model.CenterButtonContentWidth = centerButtonContentWidth;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the height of the center button content.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonContentHeightProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonContentWidth" />
		public RadialMenu<T> CenterButtonContentHeight(Double centerButtonContentHeight)
		{
			this.Model.CenterButtonContentHeight = centerButtonContentHeight;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the background of the center button of the menu when the IsOpen property is false.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFillProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		public RadialMenu<T> CenterButtonClosedFill(string centerButtonClosedFill)
		{
			this.Model.CenterButtonClosedFill = centerButtonClosedFill;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the background of the center button of the menu when the IsOpen property is false.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFillProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		public RadialMenu<T> CenterButtonClosedFill(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.CenterButtonClosedFill = brush.Model.ToJson();
			return (RadialMenu<T>)this;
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
		public RadialMenu<T> CenterButtonClosedStroke(string centerButtonClosedStroke)
		{
			this.Model.CenterButtonClosedStroke = centerButtonClosedStroke;
			return (RadialMenu<T>)this;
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
		public RadialMenu<T> CenterButtonClosedStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.CenterButtonClosedStroke = brush.Model.ToJson();
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the background of the center button of the menu when the IsOpen property is true.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFillProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStroke" />
		public RadialMenu<T> CenterButtonFill(string centerButtonFill)
		{
			this.Model.CenterButtonFill = centerButtonFill;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the background of the center button of the menu when the IsOpen property is true.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFillProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStroke" />
		public RadialMenu<T> CenterButtonFill(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.CenterButtonFill = brush.Model.ToJson();
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the background of the center button of the menu when under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFillProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStroke" />
		public RadialMenu<T> CenterButtonHotTrackFill(string centerButtonHotTrackFill)
		{
			this.Model.CenterButtonHotTrackFill = centerButtonHotTrackFill;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the background of the center button of the menu when under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFillProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStroke" />
		public RadialMenu<T> CenterButtonHotTrackFill(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.CenterButtonHotTrackFill = brush.Model.ToJson();
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the brush used for the outline of the ring of the center button when under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStrokeProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThickness" />
		public RadialMenu<T> CenterButtonHotTrackStroke(string centerButtonHotTrackStroke)
		{
			this.Model.CenterButtonHotTrackStroke = centerButtonHotTrackStroke;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the brush used for the outline of the ring of the center button when under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStrokeProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThickness" />
		public RadialMenu<T> CenterButtonHotTrackStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.CenterButtonHotTrackStroke = brush.Model.ToJson();
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the brush used for the outline of the ring of the center button when the IsOpen is true.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThickness" />
		public RadialMenu<T> CenterButtonStroke(string centerButtonStroke)
		{
			this.Model.CenterButtonStroke = centerButtonStroke;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the brush used for the outline of the ring of the center button when the IsOpen is true.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonFill" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThickness" />
		public RadialMenu<T> CenterButtonStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.CenterButtonStroke = brush.Model.ToJson();
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the width of the outline of the inner rings of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThicknessProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonClosedStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonHotTrackStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStroke" />
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.CenterButtonStrokeThickness" />
		public RadialMenu<T> CenterButtonStrokeThickness(Double centerButtonStrokeThickness)
		{
			this.Model.CenterButtonStrokeThickness = centerButtonStrokeThickness;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///The font for the control
		///</summary>
		public RadialMenu<T> Font(string font)
		{
			this.Model.Font = font;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets a boolean indicating whether the items of the menu are currently displayed. When closed, only the center button is rendered.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.IsOpenProperty" />
		///<seealso cref="E:Infragistics.Controls.Menus.XamRadialMenu.Opened" />
		///<seealso cref="E:Infragistics.Controls.Menus.XamRadialMenu.Closed" />
		public RadialMenu<T> IsOpen(bool isOpen)
		{
			this.Model.IsOpen = isOpen;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the brush for the backing of the radial menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.MenuBackgroundProperty" />
		public RadialMenu<T> MenuBackground(string menuBackground)
		{
			this.Model.MenuBackground = menuBackground;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the brush for the backing of the radial menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.MenuBackgroundProperty" />
		public RadialMenu<T> MenuBackground(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MenuBackground = brush.Model.ToJson();
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the duration of the animation performed when the IsOpen property is changed.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.MenuItemOpenCloseAnimationDurationProperty" />
		public RadialMenu<T> MenuItemOpenCloseAnimationDuration(Int32 menuItemOpenCloseAnimationDuration)
		{
			this.Model.MenuItemOpenCloseAnimationDuration = menuItemOpenCloseAnimationDuration;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the duration of the animation performed when the IsOpen property is changed.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.XamRadialMenu.IsOpen" />
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.MenuOpenCloseAnimationDurationProperty" />
		public RadialMenu<T> MenuOpenCloseAnimationDuration(Int32 menuOpenCloseAnimationDuration)
		{
			this.Model.MenuOpenCloseAnimationDuration = menuOpenCloseAnimationDuration;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the minimum number of wedges displayed by the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.MinWedgeCountProperty" />
		public RadialMenu<T> MinWedgeCount(Int32 minWedgeCount)
		{
			this.Model.MinWedgeCount = minWedgeCount;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the background of the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingFillProperty" />
		public RadialMenu<T> OuterRingFill(string outerRingFill)
		{
			this.Model.OuterRingFill = outerRingFill;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the background of the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingFillProperty" />
		public RadialMenu<T> OuterRingFill(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OuterRingFill = brush.Model.ToJson();
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the thickness of the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingThicknessProperty" />
		public RadialMenu<T> OuterRingThickness(Double outerRingThickness)
		{
			this.Model.OuterRingThickness = outerRingThickness;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the brush used for the outline of the outer ring.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingStrokeProperty" />
		public RadialMenu<T> OuterRingStroke(string outerRingStroke)
		{
			this.Model.OuterRingStroke = outerRingStroke;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the brush used for the outline of the outer ring.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingStrokeProperty" />
		public RadialMenu<T> OuterRingStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OuterRingStroke = brush.Model.ToJson();
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the width of the outline of the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.OuterRingStrokeThicknessProperty" />
		public RadialMenu<T> OuterRingStrokeThickness(Double outerRingStrokeThickness)
		{
			this.Model.OuterRingStrokeThickness = outerRingStrokeThickness;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the starting angle of the items in degrees.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.RotationInDegreesProperty" />
		public RadialMenu<T> RotationInDegrees(Double rotationInDegrees)
		{
			this.Model.RotationInDegrees = rotationInDegrees;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the starting angle of the items expressed as the percentage of the width of a single wedge/slice.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.RotationAsPercentageOfWedgeProperty" />
		public RadialMenu<T> RotationAsPercentageOfWedge(Double rotationAsPercentageOfWedge)
		{
			this.Model.RotationAsPercentageOfWedge = rotationAsPercentageOfWedge;
			return (RadialMenu<T>)this;
		}
		///<summary>
		///Returns or sets the amount of padding around each wedge in degrees.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.XamRadialMenu.WedgePaddingInDegreesProperty" />
		public RadialMenu<T> WedgePaddingInDegrees(Double wedgePaddingInDegrees)
		{
			this.Model.WedgePaddingInDegrees = wedgePaddingInDegrees;
			return (RadialMenu<T>)this;
		}
		public RadialMenu<T> PixelScalingRatio(Double pixelScalingRatio)
		{
			this.Model.PixelScalingRatio = pixelScalingRatio;
			return (RadialMenu<T>)this;
		}
	}
}
