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
	///wrapper around RadialMenuItemBaseModel class
	///</summary>
	public abstract partial class RadialMenuItemBase<T, M, A>
		where T : class
		where M : RadialMenuItemBaseModel, new()
		where A : RadialMenuItemBase<T, M, A>
	{
		///<summary>
		///Returns or sets a boolean indicating if the children should be rotated to align with the location of this element.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.AutoRotateChildrenProperty" />
		public A AutoRotateChildren(bool autoRotateChildren)
		{
			this.Model.AutoRotateChildren = autoRotateChildren;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush used for the arc displayed within the tool when checked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.CheckedHighlightBrushProperty" />
		public A CheckedHighlightBrush(string checkedHighlightBrush)
		{
			this.Model.CheckedHighlightBrush = checkedHighlightBrush;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush used for the arc displayed within the tool when checked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.CheckedHighlightBrushProperty" />
		public A CheckedHighlightBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.CheckedHighlightBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the foreground for the inner area of the item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.ForegroundProperty" />
		public A Foreground(string foreground)
		{
			this.Model.Foreground = foreground;
			return (A)this;
		}
		///<summary>
		///Returns or sets the foreground for the inner area of the item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.ForegroundProperty" />
		public A Foreground(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Foreground = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush used for the arc displayed within the tool when hot tracked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.HighlightBrushProperty" />
		public A HighlightBrush(string highlightBrush)
		{
			this.Model.HighlightBrush = highlightBrush;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush used for the arc displayed within the tool when hot tracked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.HighlightBrushProperty" />
		public A HighlightBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.HighlightBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the background of the inner area of the menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaFillProperty" />
		public A InnerAreaFill(string innerAreaFill)
		{
			this.Model.InnerAreaFill = innerAreaFill;
			return (A)this;
		}
		///<summary>
		///Returns or sets the background of the inner area of the menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaFillProperty" />
		public A InnerAreaFill(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.InnerAreaFill = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the background of the inner area of the menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaHotTrackFillProperty" />
		public A InnerAreaHotTrackFill(string innerAreaHotTrackFill)
		{
			this.Model.InnerAreaHotTrackFill = innerAreaHotTrackFill;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the background of the inner area of the menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaHotTrackFillProperty" />
		public A InnerAreaHotTrackFill(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.InnerAreaHotTrackFill = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the default border of the inner area for the menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaHotTrackStrokeProperty" />
		public A InnerAreaHotTrackStroke(string innerAreaHotTrackStroke)
		{
			this.Model.InnerAreaHotTrackStroke = innerAreaHotTrackStroke;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the default border of the inner area for the menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaHotTrackStrokeProperty" />
		public A InnerAreaHotTrackStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.InnerAreaHotTrackStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the default border of the inner area for the menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaStrokeProperty" />
		public A InnerAreaStroke(string innerAreaStroke)
		{
			this.Model.InnerAreaStroke = innerAreaStroke;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the default border of the inner area for the menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaStrokeProperty" />
		public A InnerAreaStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.InnerAreaStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the thickness of the border for the inner area for the menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.InnerAreaStrokeThicknessProperty" />
		public A InnerAreaStrokeThickness(Double innerAreaStrokeThickness)
		{
			this.Model.InnerAreaStrokeThickness = innerAreaStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Returns or sets a boolean indicating whether the item is enabled.
		///</summary>
		public A IsEnabled(bool isEnabled)
		{
			this.Model.IsEnabled = isEnabled;
			return (A)this;
		}
		///<summary>
		///Returns or sets a boolean indicating if a tooltip may be displayed for the item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.IsToolTipEnabledProperty" />
		public A IsToolTipEnabled(bool isToolTipEnabled)
		{
			this.Model.IsToolTipEnabled = isToolTipEnabled;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the background of the button within the outer ring for a menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonHotTrackFillProperty" />
		public A OuterRingButtonHotTrackFill(string outerRingButtonHotTrackFill)
		{
			this.Model.OuterRingButtonHotTrackFill = outerRingButtonHotTrackFill;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the background of the button within the outer ring for a menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonHotTrackFillProperty" />
		public A OuterRingButtonHotTrackFill(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OuterRingButtonHotTrackFill = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the foreground of the buttons in the outer ring of the menu that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonHotTrackForegroundProperty" />
		public A OuterRingButtonHotTrackForeground(string outerRingButtonHotTrackForeground)
		{
			this.Model.OuterRingButtonHotTrackForeground = outerRingButtonHotTrackForeground;
			return (A)this;
		}
		///<summary>
		///Returns or sets the foreground of the buttons in the outer ring of the menu that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonHotTrackForegroundProperty" />
		public A OuterRingButtonHotTrackForeground(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OuterRingButtonHotTrackForeground = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the default border of the button within the outer ring for a menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonHotTrackStrokeProperty" />
		public A OuterRingButtonHotTrackStroke(string outerRingButtonHotTrackStroke)
		{
			this.Model.OuterRingButtonHotTrackStroke = outerRingButtonHotTrackStroke;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the default border of the button within the outer ring for a menu item that is under the pointer.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonHotTrackStrokeProperty" />
		public A OuterRingButtonHotTrackStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OuterRingButtonHotTrackStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the default background of the button within the outer ring for a menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonFillProperty" />
		public A OuterRingButtonFill(string outerRingButtonFill)
		{
			this.Model.OuterRingButtonFill = outerRingButtonFill;
			return (A)this;
		}
		///<summary>
		///Returns or sets the default background of the button within the outer ring for a menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonFillProperty" />
		public A OuterRingButtonFill(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OuterRingButtonFill = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the foreground of the buttons in the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonForegroundProperty" />
		public A OuterRingButtonForeground(string outerRingButtonForeground)
		{
			this.Model.OuterRingButtonForeground = outerRingButtonForeground;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the foreground of the buttons in the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonForegroundProperty" />
		public A OuterRingButtonForeground(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OuterRingButtonForeground = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the default border of the button within the outer ring for a menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonStrokeProperty" />
		public A OuterRingButtonStroke(string outerRingButtonStroke)
		{
			this.Model.OuterRingButtonStroke = outerRingButtonStroke;
			return (A)this;
		}
		///<summary>
		///Returns or sets the brush for the default border of the button within the outer ring for a menu item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonStrokeProperty" />
		public A OuterRingButtonStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OuterRingButtonStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Returns or sets the width of the outline of a button in the outer ring of the menu.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.OuterRingButtonStrokeThicknessProperty" />
		public A OuterRingButtonStrokeThickness(Double outerRingButtonStrokeThickness)
		{
			this.Model.OuterRingButtonStrokeThickness = outerRingButtonStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Returns or sets the wedge at which the item should be positioned.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.WedgeIndexProperty" />
		public A WedgeIndex(Int32 wedgeIndex)
		{
			this.Model.WedgeIndex = wedgeIndex;
			return (A)this;
		}
		///<summary>
		///Returns or sets the number of wedges that the item should occupy.
		///</summary>
		///<exception cref="T:System.ArgumentOutOfRangeException">The WedgeSpan must be 1 or greater.</exception>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItemBase.WedgeSpanProperty" />
		public A WedgeSpan(Int32 wedgeSpan)
		{
			this.Model.WedgeSpan = wedgeSpan;
			return (A)this;
		}
	}
}
