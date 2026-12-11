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
	///class describing straight numeric axis base object.
	///</summary>
	public abstract partial class StraightNumericAxisBaseModel
		: NumericAxisBaseModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the axis scale mode.
		///</summary>
		public NumericScaleMode? ScaleMode
		{
			get
			{
				return GetStringEnum<NumericScaleMode>("scaleMode");
			}
			set
			{
				this.SetCamelizedStringEnum("scaleMode", value);
			}
		}

#endregion
	}
}
