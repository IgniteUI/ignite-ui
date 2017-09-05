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
	///class describing radial base object.
	///</summary>
	public abstract partial class RadialBaseModel
		: MarkerSeriesModel
	{
#region Public Properties
		///<summary>
		///Gets the effective angle axis for the current series object.
		///</summary>
		public string AngleAxis
		{
			get
			{
				return GetString("angleAxis");
			}
			set
			{
				SetString("angleAxis", value);
			}
		}

		///<summary>
		///Gets the effective value axis for the current series object.
		///</summary>
		public string ValueAxis
		{
			get
			{
				return GetString("valueAxis");
			}
			set
			{
				SetString("valueAxis", value);
			}
		}

		///<summary>
		///Gets or sets whether to clip the series to the bounds.
		///</summary>
		///<remarks>
		///Setting this property to true will decrease chart performance.
		///</remarks>
		public bool? ClipSeriesToBounds
		{
			get
			{
				return GetBool("clipSeriesToBounds");
			}
			set
			{
				SetBool("clipSeriesToBounds", value);
			}
		}

#endregion
	}
}
