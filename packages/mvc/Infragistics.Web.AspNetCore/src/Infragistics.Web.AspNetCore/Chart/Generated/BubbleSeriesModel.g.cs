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
	///class describing bubble series object.
	///</summary>
	public partial class BubbleSeriesModel
		: ScatterBaseModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the radius mapping property for the current series object.
		///</summary>
		public string RadiusMemberPath
		{
			get
			{
				return GetString("radiusMemberPath");
			}
			set
			{
				SetString("radiusMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the Label mapping property for the current series object.
		///</summary>
		public string LabelMemberPath
		{
			get
			{
				return GetString("labelMemberPath");
			}
			set
			{
				SetString("labelMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the fill mapping property for the current series object.
		///</summary>
		public string FillMemberPath
		{
			get
			{
				return GetString("fillMemberPath");
			}
			set
			{
				SetString("fillMemberPath", value);
			}
		}

#endregion
	}
}
