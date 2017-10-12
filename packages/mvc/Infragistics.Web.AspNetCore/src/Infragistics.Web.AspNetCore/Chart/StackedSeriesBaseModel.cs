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
	///class describing stackedseries base object.
	///</summary>
	public abstract partial class StackedSeriesBaseModel
		: CategorySeriesModel
	{
		  /// <summary>
        /// the chart series
        /// </summary>
        public List<StackedFragmentSeriesModel> Series
        {
            get { return GetIEnumerable<List<StackedFragmentSeriesModel>>("series"); }
            set { SetIEnumerable("series", value); }
        }
	}
}
