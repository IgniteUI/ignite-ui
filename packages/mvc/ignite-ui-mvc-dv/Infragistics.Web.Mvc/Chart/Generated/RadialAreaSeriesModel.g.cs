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
	///class describing radial area series object.
	///</summary>
	public partial class RadialAreaSeriesModel
		: AnchoredRadialSeriesModel
	{
#region Public Properties
		///<summary>
		///Determines how unknown values will be plotted on the chart.
		///</summary>
		///<remarks>
		///Null and Double.NaN are two examples of unknown values.
		///</remarks>
		public UnknownValuePlotting? UnknownValuePlotting
		{
			get
			{
				return GetStringEnum<UnknownValuePlotting>("unknownValuePlotting");
			}
			set
			{
				this.SetCamelizedStringEnum("unknownValuePlotting", value);
			}
		}

#endregion
	}
}
