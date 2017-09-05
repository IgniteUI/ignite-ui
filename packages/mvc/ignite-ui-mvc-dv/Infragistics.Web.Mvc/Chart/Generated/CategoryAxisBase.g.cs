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
	///wrapper around CategoryAxisBaseModel class
	///</summary>
	public abstract partial class CategoryAxisBase<T, M, A>
		: Axis<T, M, A>
		where T : class
		where M : CategoryAxisBaseModel, new()
		where A : CategoryAxisBase<T, M, A>
	{
		///<summary>
		///Sets the amount of space between adjacent categories for the current axis object.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>
		///The gap is silently clamped to the range [0, 1] when used.
		///</remarks>
		public A Gap(Double gap)
		{
			this.Model.Gap = gap;
			return (A)this;
		}
		///<summary>
		///Sets the amount of overlap between adjacent categories for the current axis object.
		///</summary>
		///<remarks>
		///The overlap is silently clamped to the range [-1, 1] when used.
		///</remarks>
		public A Overlap(Double overlap)
		{
			this.Model.Overlap = overlap;
			return (A)this;
		}
		///<summary>
		///Sets whether the cateogory axis should use clustering display mode even if no series are present that would force clustering mode.
		///</summary>
		public A UseClusteringMode(bool useClusteringMode)
		{
			this.Model.UseClusteringMode = useClusteringMode;
			return (A)this;
		}
	}
}
