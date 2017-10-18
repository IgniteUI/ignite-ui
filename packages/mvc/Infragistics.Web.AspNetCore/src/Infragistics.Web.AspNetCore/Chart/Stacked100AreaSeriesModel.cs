using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    ///<summary>
    ///class describing stacked 100 area series object.
    ///</summary>
    public partial class Stacked100AreaSeriesModel
		: StackedAreaSeriesModel
	{
		/// <summary>
		/// Initializes a new instance of the Stacked100AreaSeriesModel class. 
		/// </summary>
		public Stacked100AreaSeriesModel()
		{
			this.SetString("type", "stacked100Area");
		}
	}
}
