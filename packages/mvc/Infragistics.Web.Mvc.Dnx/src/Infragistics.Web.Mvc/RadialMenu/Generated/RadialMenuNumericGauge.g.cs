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
	///wrapper around RadialMenuNumericGaugeModel class
	///</summary>
	public partial class RadialMenuNumericGauge<T>
		: RadialMenuItemBase<T, RadialMenuNumericGaugeModel, RadialMenuNumericGauge<T>>
		where T : class
	{
		///<summary>
		///Returns or sets the brush used to render the line that represents the PendingValue
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.PendingValueNeedleBrushProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuNumericGauge.ValueNeedleBrush" />
		public RadialMenuNumericGauge<T> PendingValueNeedleBrush(string pendingValueNeedleBrush)
		{
			this.Model.PendingValueNeedleBrush = pendingValueNeedleBrush;
			return (RadialMenuNumericGauge<T>)this;
		}
		///<summary>
		///Returns or sets the brush used to render the line that represents the PendingValue
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.PendingValueNeedleBrushProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuNumericGauge.ValueNeedleBrush" />
		public RadialMenuNumericGauge<T> PendingValueNeedleBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.PendingValueNeedleBrush = brush.Model.ToJson();
			return (RadialMenuNumericGauge<T>)this;
		}
		///<summary>
		///Returns or sets a boolean indicating whether space should be left before the first tickmark.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.ReserveFirstSliceProperty" />
		public RadialMenuNumericGauge<T> ReserveFirstSlice(bool reserveFirstSlice)
		{
			this.Model.ReserveFirstSlice = reserveFirstSlice;
			return (RadialMenuNumericGauge<T>)this;
		}
		///<summary>
		///Returns or sets the amount that the PendingValue should be adjusted when incrementing or decrementing the value.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.SmallIncrementProperty" />
		public RadialMenuNumericGauge<T> SmallIncrement(Double smallIncrement)
		{
			this.Model.SmallIncrement = smallIncrement;
			return (RadialMenuNumericGauge<T>)this;
		}
		///<summary>
		///Returns or sets the brush used to render the tick marks.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.TickBrushProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuNumericGauge.Ticks" />
		public RadialMenuNumericGauge<T> TickBrush(string tickBrush)
		{
			this.Model.TickBrush = tickBrush;
			return (RadialMenuNumericGauge<T>)this;
		}
		///<summary>
		///Returns or sets the brush used to render the tick marks.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.TickBrushProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuNumericGauge.Ticks" />
		public RadialMenuNumericGauge<T> TickBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TickBrush = brush.Model.ToJson();
			return (RadialMenuNumericGauge<T>)this;
		}
		///<summary>
		///Returns or sets the brush used to represent the Value
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.ValueNeedleBrushProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuNumericGauge.PendingValueNeedleBrush" />
		public RadialMenuNumericGauge<T> ValueNeedleBrush(string valueNeedleBrush)
		{
			this.Model.ValueNeedleBrush = valueNeedleBrush;
			return (RadialMenuNumericGauge<T>)this;
		}
		///<summary>
		///Returns or sets the brush used to represent the Value
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.ValueNeedleBrushProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuNumericGauge.PendingValueNeedleBrush" />
		public RadialMenuNumericGauge<T> ValueNeedleBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.ValueNeedleBrush = brush.Model.ToJson();
			return (RadialMenuNumericGauge<T>)this;
		}
	}
}
