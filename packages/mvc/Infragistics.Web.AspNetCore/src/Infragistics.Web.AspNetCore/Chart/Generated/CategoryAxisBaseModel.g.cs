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
	///class describing category axis base object.
	///</summary>
	public abstract partial class CategoryAxisBaseModel
		: AxisModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the amount of space between adjacent categories for the current axis object.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>
		///The gap is silently clamped to the range [0, 1] when used.
		///</remarks>
		public Double? Gap
		{
			get
			{
				return GetDouble("gap");
			}
			set
			{
				SetDouble("gap", value);
			}
		}

		///<summary>
		///Gets or sets the amount of overlap between adjacent categories for the current axis object.
		///</summary>
		///<remarks>
		///The overlap is silently clamped to the range [-1, 1] when used.
		///</remarks>
		public Double? Overlap
		{
			get
			{
				return GetDouble("overlap");
			}
			set
			{
				SetDouble("overlap", value);
			}
		}

		///<summary>
		///Gets or sets whether the cateogory axis should use clustering display mode even if no series are present that would force clustering mode.
		///</summary>
		public bool? UseClusteringMode
		{
			get
			{
				return GetBool("useClusteringMode");
			}
			set
			{
				SetBool("useClusteringMode", value);
			}
		}

#endregion
	}
}
