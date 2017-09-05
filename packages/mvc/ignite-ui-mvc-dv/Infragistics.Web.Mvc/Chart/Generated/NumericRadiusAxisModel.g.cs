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
	///class describing numeric radius axis object.
	///</summary>
	public partial class NumericRadiusAxisModel
		: NumericAxisBaseModel
	{
#region Public Properties
		///<summary>
		///Defines the percentage of the maximum radius extent to use as the maximum radius. Should be 
		///a value between 0.0 and 1.0.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? RadiusExtentScale
		{
			get
			{
				return GetDouble("radiusExtentScale");
			}
			set
			{
				SetDouble("radiusExtentScale", value);
			}
		}

		///<summary>
		///Defines the percentage of the maximum radius extent to leave blank at the center of the chart. Should be 
		///a value between 0.0 and 1.0.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? InnerRadiusExtentScale
		{
			get
			{
				return GetDouble("innerRadiusExtentScale");
			}
			set
			{
				SetDouble("innerRadiusExtentScale", value);
			}
		}

#endregion
	}
}
