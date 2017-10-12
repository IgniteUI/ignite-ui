using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// Interface for all helper models
	/// </summary>
	public interface IModel
	{
		/// <summary>
		/// 
		/// </summary>
		/// <remarks>Return null if the model is empty and must not be included in its parent json.</remarks>
		/// <returns></returns>
		string ToJson();
	}
}
