using System;
using System.Collections.Generic;
using System.Text.RegularExpressions;
using System.Collections;
using System.Globalization;
using System.Text;
using System.Web;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// A base class for mobile models so that the options can be made into html attributes for rendering.
	/// </summary>
	public abstract class MobileModelBase : ModelBase
	{
		/// <summary>
		/// Sets the ID of the element that will be rendered for this model
		/// </summary>
		public string ID { get; set; }

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget
        /// </summary>
        public bool? Defaults
        {
            get { return GetBool("defaults"); }
            set { SetBool("defaults", value); }
        }

        #endregion

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public virtual string IdName { get { return string.Empty; } }

		/// <summary>
		/// Returns the JQueryMobileNamespace.  Default is empty string
		/// </summary>
		public static string JQueryMobileNamespace
		{
			get
			{
				if (HttpContext.Current.Items["jqmNS"] != null)
					return HttpContext.Current.Items["jqmNS"] as string;
				return string.Empty;
			}
			set
			{
				HttpContext.Current.Items["jqmNS"] = value;
			}
		}

		/// <summary>
		/// Returns the selector used to identify this widget on the client
		/// </summary>
		public virtual string Selector { get; set; }

		private bool TopLevel { get { return this.IdName.Length > 0; } }

		#region Html from object methods
		/// <summary>
		/// Serializes an arbitrary object in json using the typed serialization methods.
		/// </summary>
		/// <remarks>
		/// Returns null for unrecognized object types.
		/// </remarks>
		/// <param name="o">The object which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual object HtmlStringFromObject(object o)
		{
			return HtmlStringFromObject("", o);
		}

		/// <summary>
		/// Serializes an arbitrary object in json using the typed serialization methods.
		/// </summary>
		/// <remarks>
		/// Returns null for unrecognized object types.
		/// </remarks>
		/// <param name="o">The object which is to be serialized.</param>
		/// <param name="key">The key to use to store in a dictionary, if given</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual object HtmlStringFromObject(string key, object o)
		{
			if (o is string)
			{
				return HtmlStringFromString((string)o);
			}

			if (o is bool)
			{
				return HtmlStringFromBool((bool)o);
			}

			if (o is int)
			{
				return HtmlStringFromInt((int)o);
			}

			if (o is double)
			{
				return HtmlStringFromDouble((double)o);
			}

			if (o is DateTime)
			{
				return HtmlStringFromDateTime((DateTime)o);
			}

			if (o is IEnumerable)
			{
				return HtmlStringFromIEnumerable((IEnumerable)o);
			}

			if (o is MobileModelBase)
			{
				return ((MobileModelBase)o).ToHtmlAttributes(key);
			}

			if (o is IModel)
			{
				return ((IModel)o).ToJson();
			}

			// null representations are not placed as properties in the parent object
			return null;
		}

		/// <summary>
		/// Serializes a string object into json string, escaping all single quotes.
		/// </summary>
		/// <param name="s">The string which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string HtmlStringFromString(string s)
		{
			if (s == null)
				return "null";
			return s.Replace("'", "\\'");
		}

		/// <summary>
		/// Serializes a bool object into json.
		/// </summary>
		/// <param name="b">The bool which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string HtmlStringFromBool(bool b)
		{
			return b.ToString().ToLower();
		}

		/// <summary>
		/// Serializes an int object into json.
		/// </summary>
		/// <param name="i">The int which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string HtmlStringFromInt(int i)
		{
			return i.ToString(CultureInfo.InvariantCulture);
		}

		/// <summary>
		/// Serializes a double object into json.
		/// </summary>
		/// <param name="d">The double which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string HtmlStringFromDouble(double d)
		{
			if (d == double.NaN)
				return "Number.NaN";
			else
				return d.ToString(CultureInfo.InvariantCulture);
		}

		/// <summary>
		/// Serializes a DateTime object into json Date object.
		/// </summary>
		/// <param name="date">The DateTime which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string HtmlStringFromDateTime(DateTime date)
		{
			return string.Format(
				"new Date({0}, {1}, {2}, {3}, {4}, {5}, {6})",
				date.Year, date.Month - 1, date.Day, date.Hour, date.Minute, date.Second, date.Millisecond);
		}

		/// <summary>
		/// Serializes an IEnumerable object into json.
		/// </summary>
		/// <remarks>
		/// All objects in the IEnumerable are recursively serialized to json using the JsonFromObject method.
		/// </remarks>
		/// <param name="a">The IEnumerable object which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual object HtmlStringFromIEnumerable(IEnumerable a)
		{
			StringBuilder builder = new StringBuilder();
			IDictionary<string, object> objResult = new Dictionary<string, object>();
			foreach (var o in a)
			{
				object rep = HtmlStringFromObject(o);

				// null representations are not placed as properties in the parent object
				if (rep != null && rep is string)
				{
					builder.AppendFormat("{0}, ", rep);
				}
				else if (rep != null && rep is IDictionary<string, object>)
				{
					foreach (var kvp in rep as IDictionary<string, object>)
					{
						builder.AppendFormat("{0}, ", kvp.Value);
					}
				}
			}

			string res = builder.ToString();

			if (string.IsNullOrEmpty(res))
				// null representations are not placed as properties in the parent object
				return null;
			else
			{
				objResult.Add("0", string.Format("[ {0} ]", res.Substring(0, res.Length - 2)));
				return objResult;
			}
		}

		/// <summary>
		/// Returns a dictionary with all of the options having keys corresponding to jqm attribute conventions.
		/// </summary>
		/// <returns></returns>
		public IDictionary<string, object> ToHtmlAttributes()
		{
			return HtmlFromModelStore("", this.Store);
		}

		/// <summary>
		/// Returns a dictionary with all of the options having keys corresponding to jqm attribute conventions.
		/// </summary>
		/// <returns></returns>
		public IDictionary<string, object> ToHtmlAttributes(string key)
		{
			return HtmlFromModelStore(key, this.Store);
		}

		/// <summary>
		/// Serializes the internal model store into html attributes.
		/// </summary>
		/// <param name="key">The key to store a non top level in the dictionary</param>
		/// <param name="store">The model store.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual IDictionary<string, object> HtmlFromModelStore(string key, IDictionary<string, object> store)
		{
			IDictionary<string, object> htmlAtts = new Dictionary<string, object>();
			if (store.Count == 0)
				return htmlAtts;

			string jqmNS = "data-";
			if (!string.IsNullOrEmpty(JQueryMobileNamespace))
				jqmNS += JQueryMobileNamespace;
			string value = "";
			foreach (var kvp in store)
			{
				object representation;
				if (kvp.Value == null)
					// this value has explicitly been set to null so we should preserve it
					representation = HtmlStringFromString(null);
				else
					representation = HtmlStringFromObject(kvp.Key, kvp.Value);
				if (representation != null && representation is string)
				{
					if (this.TopLevel)
						htmlAtts.Add(jqmNS + ToJqmAttributeString(kvp.Key), representation);
					else
					{
						if (value.Length > 0)
							value += ",";
						if (kvp.Value != null && kvp.Value.GetType() != typeof(bool))
							value += string.Format("\"{0}\":\"{1}\"", kvp.Key, representation);
						else
							value += string.Format("\"{0}\":{1}", kvp.Key, representation);
					}
				}
				else if (representation is IDictionary<string, object> && (representation as IDictionary<string, object>).Count > 0)
				{
					if (this.TopLevel)
					{
						foreach (var kvp_sub in (IDictionary<string, object>)representation)
						{
							if (kvp_sub.Key != kvp.Key)
								htmlAtts.Add(jqmNS + ToJqmAttributeString(kvp.Key), kvp_sub.Value);
							else
								htmlAtts.Add(kvp_sub);
						}
					}
					else
					{
						if (value.Length > 0)
							value += ",";
						foreach (var kvp_sub in (IDictionary<string, object>)representation)
						{
							value += string.Format("\"{0}\":{1}", kvp.Key, kvp_sub.Value);
						}
					}
				}
			}
			if (!TopLevel)
			{
				htmlAtts.Add(jqmNS + ToJqmAttributeString(key), "{" + value + "}");
			}

			return  htmlAtts;
		}
		#endregion

		#region options into attributes
		private Regex _convert = new Regex("[A-Z]+");
		/// <summary>
		/// Converts a string that is used for the options (in JS init) to a string used for html markup instantiation
		/// </summary>
		/// <param name="option"></param>
		/// <returns></returns>
		protected virtual string ToJqmAttributeString(string option)
		{
			return _convert.Replace(option, new MatchEvaluator(AddDash));
		}

		private string AddDash(Match match)
		{
			return "-" + match.Value.ToLower();
		}
		#endregion

		#region Overrides
		/* DAY 8/30/12 120124-  Setting Null values for bool? properties renders the corresponding attribute */
		/// <summary>
		/// Sets a value to a bool property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <param name="value">The value of the property.</param>
		protected override void SetBool(string property, bool? value)
		{
			if (value != null)
				base.SetBool(property, value);
			else
				this.Store.Remove(property);
		}
		#endregion

		// name of INPUT/SELECT/etc. which is used to persist value from client after postback
		internal string InputName
		{
			get { return GetString("inputName"); }
			set { SetString("inputName", value); }
		}
	}
}
