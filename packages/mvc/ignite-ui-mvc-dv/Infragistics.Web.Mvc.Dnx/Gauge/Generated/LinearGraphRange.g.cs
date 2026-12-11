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
	///wrapper around LinearGraphRangeModel class
	///</summary>
	public partial class LinearGraphRange<T>
		where T : class
	{
		///<summary>
		///Sets the name of the range.
		///</summary>
		public LinearGraphRange<T> Name(string name)
		{
			this.Model.Name = name;
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the range.
		///</summary>
		public LinearGraphRange<T> Brush(string brush)
		{
			this.Model.Brush = brush;
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the range.
		///</summary>
		public LinearGraphRange<T> Brush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Brush = brush.Model.ToJson();
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the outline to use when rendering the range.
		///</summary>
		public LinearGraphRange<T> Outline(string outline)
		{
			this.Model.Outline = outline;
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the outline to use when rendering the range.
		///</summary>
		public LinearGraphRange<T> Outline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Outline = brush.Model.ToJson();
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the value at which the range starts along the scale.
		///</summary>
		public LinearGraphRange<T> StartValue(Double startValue)
		{
			this.Model.StartValue = startValue;
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the value at which the range ends along the scale.
		///</summary>
		public LinearGraphRange<T> EndValue(Double endValue)
		{
			this.Model.EndValue = endValue;
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the distance measured from the front/bottom of the bullet graph (from 0 to 1) at which to start rendering the inner edge of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal width/height of the bullet graph.
		///</summary>
		public LinearGraphRange<T> InnerStartExtent(Double innerStartExtent)
		{
			this.Model.InnerStartExtent = innerStartExtent;
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the distance measured from the front/bottom of the bullet graph (from 0 to 1) at which to end rendering the inner edge of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal width/height of the bullet graph.
		///</summary>
		public LinearGraphRange<T> InnerEndExtent(Double innerEndExtent)
		{
			this.Model.InnerEndExtent = innerEndExtent;
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the distance measured from the front/bottom of the bullet graph (from 0 to 1) at which to start rendering the outer edge of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal width/height of the bullet graph.
		///</summary>
		public LinearGraphRange<T> OuterStartExtent(Double outerStartExtent)
		{
			this.Model.OuterStartExtent = outerStartExtent;
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the distance measured from the front/bottom of the bullet graph (from 0 to 1) at which to end rendering the outer edge of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal width/height of the bullet graph.
		///</summary>
		public LinearGraphRange<T> OuterEndExtent(Double outerEndExtent)
		{
			this.Model.OuterEndExtent = outerEndExtent;
			return (LinearGraphRange<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering this range's outline.
		///</summary>
		public LinearGraphRange<T> StrokeThickness(Double strokeThickness)
		{
			this.Model.StrokeThickness = strokeThickness;
			return (LinearGraphRange<T>)this;
		}
	}
}
