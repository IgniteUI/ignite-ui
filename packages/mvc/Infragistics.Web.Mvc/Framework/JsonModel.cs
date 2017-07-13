using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// A model used when exact json representation of serialization is required.
	/// </summary>
	internal class JsonModel : IModel
	{
		#region Constructor
		/// <summary>
		/// Default constructor.
		/// </summary>
		public JsonModel()
		{
		}

		/// <summary>
		/// Constructor used to create a new JsonModel with the specified json as representation.
		/// </summary>
		/// <param name="json">The json representation.</param>
		public JsonModel(string json)
		{
			Json = json;
		}
		#endregion

		#region Public Properties
		/// <summary>
		/// The json representation.
		/// </summary>
		public string Json { get; set; }
		#endregion

		#region Public Methods
		/// <summary>
		/// <see cref="IModel.ToJson()"/>
		/// </summary>
		/// <returns></returns>
		public string ToJson()
		{
			return Json;
		}
		#endregion
	}
}