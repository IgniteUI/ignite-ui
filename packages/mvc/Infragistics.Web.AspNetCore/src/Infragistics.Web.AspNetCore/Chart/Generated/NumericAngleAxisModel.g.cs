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
	///class describing numeric angle axis object.
	///</summary>
	public partial class NumericAngleAxisModel
		: NumericAxisBaseModel
	{
#region Public Properties
		///<summary>
		///Indicates the angle in degress that the chart's 0th angle should be offset.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? StartAngleOffset
		{
			get
			{
				return GetDouble("startAngleOffset");
			}
			set
			{
				SetDouble("startAngleOffset", value);
			}
		}

#endregion
	}
}
