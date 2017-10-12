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
	///wrapper around BulletGraphRangeModel class
	///</summary>
	public partial class LinearGraphRange<T>
		where T : class
	{
		private LinearGraphRangeModel _model = new LinearGraphRangeModel();
		/// <summary>
		/// The model to use to store configuration data.
		/// </summary>
		public LinearGraphRangeModel Model { get { return _model; } }


	}
}
