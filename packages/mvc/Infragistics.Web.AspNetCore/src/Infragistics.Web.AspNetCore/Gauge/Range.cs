using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///wrapper around RangeModel class
	///</summary>
	public partial class Range<T>
		where T : class
	{
		private RangeModel _model = new RangeModel();
		/// <summary>
		/// The model to use to store configuration data.
		/// </summary>
		public RangeModel Model { get { return _model; } }


	}
}
