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
	///wrapper around AxisModel class
	///</summary>
	public abstract partial class Axis<T, M, A>
		where T : class
		where M : AxisModel, new()
		where A : Axis<T, M, A>
	{
		///<summary>
		///Sets the Title property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A Title(string title)
		{
			this.Model.Title = title;
			return (A)this;
		}
		///<summary>
		///Sets the Stroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>Null is treated as auto. The axis stroke will be displayed or not based on the axis type and series used with it.</remarks>
		public A Stroke(string stroke)
		{
			this.Model.Stroke = stroke;
			return (A)this;
		}
		///<summary>
		///Sets the Stroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>Null is treated as auto. The axis stroke will be displayed or not based on the axis type and series used with it.</remarks>
		public A Stroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Stroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the StrokeThickness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A StrokeThickness(Double strokeThickness)
		{
			this.Model.StrokeThickness = strokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the Strip property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A Strip(string strip)
		{
			this.Model.Strip = strip;
			return (A)this;
		}
		///<summary>
		///Sets the Strip property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A Strip(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Strip = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the MajorStroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>Null is treated as auto. Major lines will be displayed or not based on the axis type and series used with it.</remarks>
		public A MajorStroke(string majorStroke)
		{
			this.Model.MajorStroke = majorStroke;
			return (A)this;
		}
		///<summary>
		///Sets the MajorStroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>Null is treated as auto. Major lines will be displayed or not based on the axis type and series used with it.</remarks>
		public A MajorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MajorStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the MajorStrokeThickness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A MajorStrokeThickness(Double majorStrokeThickness)
		{
			this.Model.MajorStrokeThickness = majorStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the MinorStroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A MinorStroke(string minorStroke)
		{
			this.Model.MinorStroke = minorStroke;
			return (A)this;
		}
		///<summary>
		///Sets the MinorStroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A MinorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MinorStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the MinorStrokeThickness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A MinorStrokeThickness(Double minorStrokeThickness)
		{
			this.Model.MinorStrokeThickness = minorStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the TickStroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TickStroke(string tickStroke)
		{
			this.Model.TickStroke = tickStroke;
			return (A)this;
		}
		///<summary>
		///Sets the TickStroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TickStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TickStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the TickStrokeThickness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TickStrokeThickness(Double tickStrokeThickness)
		{
			this.Model.TickStrokeThickness = tickStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the TickLength property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TickLength(Double tickLength)
		{
			this.Model.TickLength = tickLength;
			return (A)this;
		}
		///<summary>
		///Sets the IsDisabled property. If true, the axis will not be rendered.
		///<para>This is a dependency property.</para>
		///</summary>
		public A IsDisabled(bool isDisabled)
		{
			this.Model.IsDisabled = isDisabled;
			return (A)this;
		}
		///<summary>
		///Sets the IsInverted property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A IsInverted(bool isInverted)
		{
			this.Model.IsInverted = isInverted;
			return (A)this;
		}
		///<summary>
		///Sets whether to use more advanced heuristics when determining the initial number of labels to render, before resolving collisions, etc.
		///</summary>
		public A UseEnhancedIntervalManagement(bool useEnhancedIntervalManagement)
		{
			this.Model.UseEnhancedIntervalManagement = useEnhancedIntervalManagement;
			return (A)this;
		}
		///<summary>
		///Sets the mininum desired characters to be displayed for horizontal axes when using advanced label heuristics. -1 will attempt to adjust the interval to precisely fit the horizontal labels.
		///</summary>
		public A EnhancedIntervalMinimumCharacters(Int32 enhancedIntervalMinimumCharacters)
		{
			this.Model.EnhancedIntervalMinimumCharacters = enhancedIntervalMinimumCharacters;
			return (A)this;
		}
		///<summary>
		///Sets the CrossingAxis property.
		///</summary>
		public A CrossingAxis(string crossingAxis)
		{
			this.Model.CrossingAxis = crossingAxis;
			return (A)this;
		}
		///<summary>
		///Sets whether the series should expect that properties in its items source may be functions that need to be
		///evaluated to yield their value. This defaults to false, as there will be a subtle performance impact to using this feature.
		///This value must be set before assigning an item's source to take effect.
		///</summary>
		public A ExpectFunctions(bool expectFunctions)
		{
			this.Model.ExpectFunctions = expectFunctions;
			return (A)this;
		}
	}
}
