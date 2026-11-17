#region using
using System;
using System.Web.Mvc;
using System.Web.Script.Serialization;
#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Custom extension of LargeJsonResult to handle total count or items in data used by async LoadOnDemand
	/// </summary>
	public class ComboJsonResult : LargeJsonResult
	{
		#region Members
		private ComboModel _combo;
		#endregion

		#region Constructor
		/// <summary>
		/// Constructor initializing maximum length, recursion limit, request behavior, combo and data.
		/// </summary>
		/// <param name="combo">Reference to Combo</param>
		/// <param name="data">Data</param>
		public ComboJsonResult(ComboModel combo, object data)
		{
			MaxJsonLength = Int32.MaxValue;
			RecursionLimit = 100;
			this.JsonRequestBehavior = JsonRequestBehavior.AllowGet;
			this._combo = combo;
			this.Data = data;
		}
		#endregion

		#region ExecuteResult
		/// <summary>
		/// override set response types and the instantiation of the JavaScriptSerializer
		/// </summary>
		/// <param name="context"></param>
		public override void ExecuteResult(ControllerContext context)
		{
			if (context == null)
				throw new ArgumentNullException("context");
			if (JsonRequestBehavior == JsonRequestBehavior.DenyGet && String.Equals(context.HttpContext.Request.HttpMethod, "GET", StringComparison.OrdinalIgnoreCase))
				throw new InvalidOperationException(SR.GetString("Common_JsonRequestGetNotAllowed"));
			System.Web.HttpResponseBase response = context.HttpContext.Response;
			if (!String.IsNullOrEmpty(ContentType))
				response.ContentType = ContentType;
			else
				response.ContentType = "application/json";
			if (ContentEncoding != null)
				response.ContentEncoding = ContentEncoding;
			if (Data != null)
			{
				JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = MaxJsonLength, RecursionLimit = RecursionLimit };
				string str = serializer.Serialize(Data);
				if (this._combo != null)
				{
					int len = (str == null) ? 0 : str.Length;
					int totalCount = this._combo.totalCount;
					// insert extra item in array which represents total number of rows used by LoadOnDemand
					// that item will be removed on client, so, dataSource gets correct number of rows
					if (len > 2 && str[len - 1] == ']' && (totalCount != this._combo.totalCountAll || (this._combo.pageSize > 0 && this._combo.pageSize < totalCount)))
						str = str.Substring(0, len - 1) + ",{\":totals:\":\"" + totalCount + ":" + this._combo.totalCountAll + "\"}]";
				}
				response.Write(str);
			}
		}
		#endregion
	}
}