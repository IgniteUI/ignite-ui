#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Class describing options available for the Mobile Rating.
	/// </summary>
	public class RatingModel : MobileModelWidgetBase
	{
		#region Constructor
		/// <summary>
		/// Create RatingModel
		/// </summary>
		public RatingModel()
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Sets custom attributes for main html element used by control
		/// </summary>
		/// <remarks>
		/// <p class="body">Dictionary of attributes passed to TagBuilder.MergeAttributes(value).</p>
		/// </remarks>
		public IDictionary<string, object> HtmlAttributes { get; set; }

		/// <summary>
		/// Sets value for control.
		/// </summary>
		/// <remarks>
		/// <p class="body">Value in range from 0 to 1. Default value in the widget is 0.</p>
		/// <p class="note">Note: If Value is set, then new value will have priority over value modified on client. Client value will not persist between postbacks.</p>
		/// </remarks>
		public double? Value
		{
			get { return GetDouble("value"); }
			set { SetDouble("value", value); }
		}

		/// <summary>
		/// Sets number of vote items.
		/// </summary>
		/// <remarks>
		/// <p class="body">Default value in the widget is 5.</p>
		/// </remarks>
		public int? VoteCount
		{
			get { return GetInt("voteCount"); }
			set { SetInt("voteCount", value); }
		}

		/// <summary>
		/// Setswhether the rating is read-only or editable
		/// </summary>
		/// <remarks>
		/// <p class="body">Default value in the widget is false and control has horizontal orientation.</p>
		/// </remarks>
		public bool? ReadOnly
		{
			get { return GetBool("readOnly"); }
			set { SetBool("readOnly", value); }
		}

		/// <summary>
		/// Sets width of vote item in pixels.
		/// </summary>
		/// <remarks>
		/// <p class="body">Default value in the widget is not set and width is defined by css classes.</p>
		/// </remarks>
		public int? VoteWidth
		{
			get { return GetInt("voteWidth"); }
			set { SetInt("voteWidth", value); }
		}

		/// <summary>
		/// Sets height of vote item in pixels.
		/// </summary>
		/// <remarks>
		/// <p class="body">Default value in the widget is not set and height is defined by css classes.</p>
		/// </remarks>
		public int? VoteHeight
		{
			get { return GetInt("voteHeight"); }
			set { SetInt("voteHeight", value); }
		}

		
		#endregion // Public Properties


		#region GetClientValue
		/// <summary>
		/// Get value from client
		/// </summary>
		/// <param name="request">Reference to HttpRequest</param>
		/// <param name="name">Name of field</param>
		/// <returns>Client value or null</returns>
		public static double? GetClientValue(System.Web.HttpRequest request, string name)
		{
			System.Collections.Specialized.NameValueCollection names = request.Params;
			return StrToNum((names == null) ? null : names[name]);
		}
		/// <summary>
		/// Get value from client
		/// </summary>
		/// <param name="controller">Reference to controller</param>
		/// <param name="name">Name of field</param>
		/// <returns>Client value or null</returns>
		public static double? GetClientValue(Controller controller, string name)
		{
			if (controller == null || controller.Request == null)
				return null;
			System.Collections.Specialized.NameValueCollection names = controller.Request.Params;
			return StrToNum((names == null) ? null : names[name]);
		}
		/// <summary>
		/// Get value from client
		/// </summary>
		/// <param name="helper"></param>
		/// <param name="name">Name of field</param>
		/// <returns>Client value or null</returns>
		public static double? GetClientValue(System.Web.Mvc.HtmlHelper helper, string name)
		{
			return StrToNum(RatingModel.StringFromClient(helper, name));
		}
		private static double? StrToNum(string str)
		{
			if (str == null)
				return null;
			if (str.Length > 0 && str != "null")
			{
				double convertedValue;
				if (ConvertUtils.TryChangeType(str, out convertedValue))
					return convertedValue;
			}
			return null;
		}
		#endregion

		#region StringFromClient
		private static string StringFromClient(System.Web.Mvc.HtmlHelper helper, string name)
		{
			System.Collections.Specialized.NameValueCollection names = null;
			object request = null;
			if (helper != null && helper.ViewContext != null && helper.ViewContext.HttpContext != null)
				request = helper.ViewContext.HttpContext.Request;
			if (request == null && System.Web.HttpContext.Current != null)
				request = System.Web.HttpContext.Current.Request;
			if (request is System.Web.HttpRequestBase)
				names = ((System.Web.HttpRequestBase)request).Params;
			else if (request is System.Web.HttpRequest)
				names = ((System.Web.HttpRequest)request).Params;
			return (names == null) ? null : names[name];
		}
		#endregion

		private string _selector;
		/// <summary>
		/// Returns the selector to find igRating widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='igrating')";
				return _selector;
			}
			set
			{
				_selector = value;
			}
		}

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "Rating"; } }

	}
}