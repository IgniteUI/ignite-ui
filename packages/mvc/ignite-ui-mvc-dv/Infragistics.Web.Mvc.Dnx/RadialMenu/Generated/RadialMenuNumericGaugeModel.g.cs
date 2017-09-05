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
	///class describing radial menu numeric gauge object.
	///</summary>
	public partial class RadialMenuNumericGaugeModel
		: RadialMenuItemBaseModel
	{
#region Public Properties
		///<summary>
		///Returns or sets the brush used to render the line that represents the PendingValue
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.PendingValueNeedleBrushProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuNumericGauge.ValueNeedleBrush" />
		public string PendingValueNeedleBrush
		{
			get
			{
				return GetJSLiteral("pendingValueNeedleBrush");
			}
			set
			{
				SetBrush("pendingValueNeedleBrush", value);
			}
		}

		///<summary>
		///Returns or sets a boolean indicating whether space should be left before the first tickmark.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.ReserveFirstSliceProperty" />
		public bool? ReserveFirstSlice
		{
			get
			{
				return GetBool("reserveFirstSlice");
			}
			set
			{
				SetBool("reserveFirstSlice", value);
			}
		}

		///<summary>
		///Returns or sets the amount that the PendingValue should be adjusted when incrementing or decrementing the value.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.SmallIncrementProperty" />
		public Double? SmallIncrement
		{
			get
			{
				return GetDouble("smallIncrement");
			}
			set
			{
				SetDouble("smallIncrement", value);
			}
		}

		///<summary>
		///Returns or sets the brush used to render the tick marks.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.TickBrushProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuNumericGauge.Ticks" />
		public string TickBrush
		{
			get
			{
				return GetJSLiteral("tickBrush");
			}
			set
			{
				SetBrush("tickBrush", value);
			}
		}

		///<summary>
		///Returns or sets the brush used to represent the Value
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuNumericGauge.ValueNeedleBrushProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuNumericGauge.PendingValueNeedleBrush" />
		public string ValueNeedleBrush
		{
			get
			{
				return GetJSLiteral("valueNeedleBrush");
			}
			set
			{
				SetBrush("valueNeedleBrush", value);
			}
		}

#endregion
	}
}
