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
	///wrapper around RangeModel class
	///</summary>
	public partial class Range<T>
		where T : class
	{
		///<summary>
		///Sets the name of the range.
		///</summary>
		public Range<T> Name(string name)
		{
			this.Model.Name = name;
			return (Range<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the range.
		///</summary>
		public Range<T> Brush(string brush)
		{
			this.Model.Brush = brush;
			return (Range<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the range.
		///</summary>
		public Range<T> Brush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Brush = brush.Model.ToJson();
			return (Range<T>)this;
		}
		///<summary>
		///Sets the outline to use when rendering the range.
		///</summary>
		public Range<T> Outline(string outline)
		{
			this.Model.Outline = outline;
			return (Range<T>)this;
		}
		///<summary>
		///Sets the outline to use when rendering the range.
		///</summary>
		public Range<T> Outline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Outline = brush.Model.ToJson();
			return (Range<T>)this;
		}
		///<summary>
		///Sets the value at which the range starts along the scale.
		///</summary>
		public Range<T> StartValue(Double startValue)
		{
			this.Model.StartValue = startValue;
			return (Range<T>)this;
		}
		///<summary>
		///Sets the value at which the range ends along the scale.
		///</summary>
		public Range<T> EndValue(Double endValue)
		{
			this.Model.EndValue = endValue;
			return (Range<T>)this;
		}
		///<summary>
		///Sets the distance from the center of the gauge (from 0 to 1) at which to start rendering the inner sweep of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Range<T> InnerStartExtent(Double innerStartExtent)
		{
			this.Model.InnerStartExtent = innerStartExtent;
			return (Range<T>)this;
		}
		///<summary>
		///Sets the distance from the center of the gauge (from 0 to 1) at which to end rendering the inner sweep of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Range<T> InnerEndExtent(Double innerEndExtent)
		{
			this.Model.InnerEndExtent = innerEndExtent;
			return (Range<T>)this;
		}
		///<summary>
		///Sets the distance from the center of the gauge (from 0 to 1) at which to start rendering the outer sweep of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Range<T> OuterStartExtent(Double outerStartExtent)
		{
			this.Model.OuterStartExtent = outerStartExtent;
			return (Range<T>)this;
		}
		///<summary>
		///Sets the distance from the center of the gauge (from 0 to 1) at which to end rendering the outer sweep of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Range<T> OuterEndExtent(Double outerEndExtent)
		{
			this.Model.OuterEndExtent = outerEndExtent;
			return (Range<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering this range's outline.
		///</summary>
		public Range<T> StrokeThickness(Double strokeThickness)
		{
			this.Model.StrokeThickness = strokeThickness;
			return (Range<T>)this;
		}
	}
}
