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
	///wrapper around MarkerSeriesModel class
	///</summary>
	public abstract partial class MarkerSeries<T, M, A>
		: Series<T, M, A>
		where T : class
		where M : MarkerSeriesModel, new()
		where A : MarkerSeries<T, M, A>
	{
		///<summary>
		///Sets the marker type for the current series object.
		///</summary>
		///<remarks>
		///If the MarkerTemplate property is set, the setting of the MarkerType property will be ignored.
		///</remarks>
		public A MarkerType(MarkerType markerType)
		{
			this.Model.MarkerType = markerType;
			return (A)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public A MarkerBrush(string markerBrush)
		{
			this.Model.MarkerBrush = markerBrush;
			return (A)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public A MarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public A MarkerOutline(string markerOutline)
		{
			this.Model.MarkerOutline = markerOutline;
			return (A)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public A MarkerOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerOutline = brush.Model.ToJson();
			return (A)this;
		}
	}
}
