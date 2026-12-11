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
	///class describing time axis base object.
	///</summary>
	public abstract partial class TimeAxisBaseModel
		: CategoryAxisBaseModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the DateTime mapping property for the axis.
		///</summary>
		public string DateTimeMemberPath
		{
			get
			{
				return GetString("dateTimeMemberPath");
			}
			set
			{
				SetString("dateTimeMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets whether the data assigned to the date time axis should be considered pre-sorted by date/time.
		///</summary>
		public bool? IsDataPreSorted
		{
			get
			{
				return GetBool("isDataPreSorted");
			}
			set
			{
				SetBool("isDataPreSorted", value);
			}
		}

#endregion
	}
}
