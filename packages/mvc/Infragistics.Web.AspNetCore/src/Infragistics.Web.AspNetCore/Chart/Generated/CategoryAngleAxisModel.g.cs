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
	///class describing category angle axis object.
	///</summary>
	public partial class CategoryAngleAxisModel
		: CategoryAxisBaseModel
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

		///<summary>
		///Gets or sets the frequency of displayed labels.
		///</summary>
		///<remarks>
		///The set value is a factor that determines which labels will be hidden. For example, an interval of 2 will display every other label.
		///</remarks>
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
		///Gets or sets the frequency of displayed minor lines.
		///</summary>
		///<remarks>
		///The set value is a factor that determines how the minor lines will be displayed.
		///</remarks>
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

#endregion
	}
}
