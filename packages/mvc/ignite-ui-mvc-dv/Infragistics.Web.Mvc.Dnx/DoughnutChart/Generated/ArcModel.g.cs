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
	///class describing arc object.
	///</summary>
	public partial class ArcModel
		: PieChartBaseModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the ending angle of the chart.
		///</summary>
		///<remarks>
		///The default value is 360.
		///</remarks>
		public Double? EndAngle
		{
			get
			{
				return GetDouble("endAngle");
			}
			set
			{
				SetDouble("endAngle", value);
			}
		}

#endregion
	}
}
