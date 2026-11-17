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
	///wrapper around NumericAxisBaseModel class
	///</summary>
	public abstract partial class NumericAxisBase<T, M, A>
		: Axis<T, M, A>
		where T : class
		where M : NumericAxisBaseModel, new()
		where A : NumericAxisBase<T, M, A>
	{
		///<summary>
		///Sets the MinimumValue property.
		///</summary>
		public A MinimumValue(Double minimumValue)
		{
			this.Model.MinimumValue = minimumValue;
			return (A)this;
		}
		///<summary>
		///Sets the MaximumValue property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A MaximumValue(Double maximumValue)
		{
			this.Model.MaximumValue = maximumValue;
			return (A)this;
		}
		///<summary>
		///Sets the Interval property.
		///</summary>
		public A Interval(Double interval)
		{
			this.Model.Interval = interval;
			return (A)this;
		}
		///<summary>
		///Sets the MinorInterval property.
		///</summary>
		public A MinorInterval(Double minorInterval)
		{
			this.Model.MinorInterval = minorInterval;
			return (A)this;
		}
		///<summary>
		///Sets the ReferenceValue property.
		///<para>This is a dependency property.</para>
		///</summary>
		public A ReferenceValue(Double referenceValue)
		{
			this.Model.ReferenceValue = referenceValue;
			return (A)this;
		}
		///<summary>
		///Sets the IsLogarithmic property.
		///</summary>
		public A IsLogarithmic(bool isLogarithmic)
		{
			this.Model.IsLogarithmic = isLogarithmic;
			return (A)this;
		}
		///<summary>
		///Sets the LogarithmBase property.
		///</summary>
		public A LogarithmBase(Int32 logarithmBase)
		{
			this.Model.LogarithmBase = logarithmBase;
			return (A)this;
		}
	}
}
