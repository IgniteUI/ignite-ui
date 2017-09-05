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
	///class describing numeric axis base object.
	///</summary>
	public abstract partial class NumericAxisBaseModel
		: AxisModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the MinimumValue property.
		///</summary>
		public Double? MinimumValue
		{
			get
			{
				return GetDouble("minimumValue");
			}
			set
			{
				SetDouble("minimumValue", value);
			}
		}

		///<summary>
		///Gets or sets the MaximumValue property.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? MaximumValue
		{
			get
			{
				return GetDouble("maximumValue");
			}
			set
			{
				SetDouble("maximumValue", value);
			}
		}

		///<summary>
		///Gets or sets the Interval property.
		///</summary>
		public Double? Interval
		{
			get
			{
				return GetDouble("interval");
			}
			set
			{
				SetDouble("interval", value);
			}
		}

		///<summary>
		///Gets or sets the MinorInterval property.
		///</summary>
		public Double? MinorInterval
		{
			get
			{
				return GetDouble("minorInterval");
			}
			set
			{
				SetDouble("minorInterval", value);
			}
		}

		///<summary>
		///Gets or sets the ReferenceValue property.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? ReferenceValue
		{
			get
			{
				return GetDouble("referenceValue");
			}
			set
			{
				SetDouble("referenceValue", value);
			}
		}

		///<summary>
		///Gets or sets the IsLogarithmic property.
		///</summary>
		public bool? IsLogarithmic
		{
			get
			{
				return GetBool("isLogarithmic");
			}
			set
			{
				SetBool("isLogarithmic", value);
			}
		}

		///<summary>
		///Gets or sets the LogarithmBase property.
		///</summary>
		public Int32? LogarithmBase
		{
			get
			{
				return GetInt("logarithmBase");
			}
			set
			{
				SetInt("logarithmBase", value);
			}
		}

#endregion
	}
}
