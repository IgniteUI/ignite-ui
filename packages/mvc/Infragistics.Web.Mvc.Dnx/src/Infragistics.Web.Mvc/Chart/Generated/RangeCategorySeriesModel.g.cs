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
	///class describing range category series object.
	///</summary>
	public abstract partial class RangeCategorySeriesModel
		: CategorySeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the value mapping property for the current series object.
		///</summary>
		public string LowMemberPath
		{
			get
			{
				return GetString("lowMemberPath");
			}
			set
			{
				SetString("lowMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the value mapping property for the current series object.
		///</summary>
		public string HighMemberPath
		{
			get
			{
				return GetString("highMemberPath");
			}
			set
			{
				SetString("highMemberPath", value);
			}
		}

#endregion
	}
}
