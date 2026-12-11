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
	///class describing polar spline area series object.
	///</summary>
	public partial class PolarSplineAreaSeriesModel
		: PolarLineSeriesBaseModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the Stiffness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? Stiffness
		{
			get
			{
				return GetDouble("stiffness");
			}
			set
			{
				SetDouble("stiffness", value);
			}
		}

#endregion
	}
}
