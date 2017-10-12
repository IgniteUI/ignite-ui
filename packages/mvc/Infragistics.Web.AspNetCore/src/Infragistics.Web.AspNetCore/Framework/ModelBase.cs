using System;
using System.Collections.Generic;
using System.Linq;

using System.Globalization;
using System.Text;
using System.Collections;
using System.Reflection;
using Infragistics.Web.Mvc.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// A base class for all options models that provides easy serialization to JSON.
	/// The supported property Types are string, int, bool, double, ModelBase(other models) or an
	/// IEnumerable of those.
	/// </summary>
	/// <remarks>
	/// Note that nulls, the empty object {}, the empty array [] or any other values that cannot be serialized are omitted.
	/// </remarks>
	public class ModelBase : BaseTagHelper, IModel
	{
		#region Protected Methods
		#region JSON Render Helpers

		/// <summary>
		/// Serializes an arbitrary object in json using the Typed serialization methods.
		/// </summary>
		/// <remarks>
		/// Returns null for unrecognized object Types.
		/// </remarks>
		/// <param name="o">The object which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string JsonFromObject(object o)
		{
			if (o is string)
			{
				return JsonFromString((string)o);
			}

			if (o is bool)
			{
				return JsonFromBool((bool)o);
			}

			if (o is int)
			{
				return JsonFromInt((int)o);
			}

			if (o is double)
			{
				return JsonFromDouble((double)o);
			}

			if (o is float)
			{
				return JsonFromFloat((float)o);
			}

			if (o is Enum)
			{
				return JsonFromString(o.ToString().ToLowerInvariant());
			}

			if (o is DateTime)
			{
				return JsonFromDateTime((DateTime)o);
			}

            if (o is IDictionary<string, object>)
            {
                return JsonFromIDictionary((IDictionary<string, object>)o);
            }

            if (o is IEnumerable)
			{
				return JsonFromIEnumerable((IEnumerable)o);
			}
            if (o is BrushJsonModel)
            {
                string json = ((BrushJsonModel)o).ToJson();

                if (string.IsNullOrEmpty(json) || json[0] == '{')
                {
                    return json; // case for gradient brushes like brush: { type: "linearGradient", colorStops: [{ color: "red", offset: 0 }, { color: "yellow", offset: 1 }]}
                }
                return string.Format("'{0}'", json); // handling simple brushes, which are just strings and need the single quotes.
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
		protected virtual string JsonFromString(string s)
		{
			// L.A. 18 February 2013 - Fixing bug #132508
			// Header text appears as null when using a blank string in MVC Helpers
			if (s == null)
			{
				return "null";
			}
			if (s == "")
			{
				return "''";
			}

            //D.P. 18th Dec 2015 Bug 211336: igTextEditor Multiline value not encoded and causes an exception
            //s = HttpUtility.JavaScriptStringEncode(s); // Only .NET4 and up  
            s = s.Replace("\n", "\\n").Replace("\r", "\\r").Replace("\t", "\\t");

            return "'" + s.Replace("'", "\\'") + "'";
		}

		/// <summary>
		/// Serializes a bool object into json.
		/// </summary>
		/// <param name="b">The bool which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string JsonFromBool(bool b)
		{
			return b.ToString().ToLower();
		}

		/// <summary>
		/// Serializes an int object into json.
		/// </summary>
		/// <param name="i">The int which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string JsonFromInt(int i)
		{
			return i.ToString(CultureInfo.InvariantCulture);
		}

		/// <summary>
		/// Serializes a double object into json.
		/// </summary>
		/// <param name="d">The double which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string JsonFromDouble(double d)
		{
			if (d == double.NaN)
				return "Number.NaN";
			else
			return d.ToString(CultureInfo.InvariantCulture);
		}

		/// <summary>
		/// Serializes a float object into json.
		/// </summary>
		/// <param name="f">The float which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string JsonFromFloat(float f)
		{
			if (f == float.NaN)
				return "Number.NaN";
			else
				return f.ToString(CultureInfo.InvariantCulture);
		}

		/// <summary>
		/// Serializes a DateTime object into json Date object.
		/// </summary>
		/// <param name="date">The DateTime which is to be serialized.</param>
		/// <returns>The result of the serialization.</returns>
		protected virtual string JsonFromDateTime(DateTime date)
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
		protected virtual string JsonFromIEnumerable(IEnumerable a)
		{
			StringBuilder builder = new StringBuilder();
			foreach (var o in a)
			{
                string rep = null;
                // AK 06/19/2017 - #159821
                // If we are iterating through a list of strings - there is a good chance they are already JSON pbjects.
                // In this case no need to process those strings again or they will be encoded
                if (o is string)
                {
                    rep = (string)o;
                }

                if (string.IsNullOrEmpty(rep) || rep[0] != '{')
                {
                    rep = JsonFromObject(o);
                }

                // null representations are not placed as properties in the parent object
                if (rep != null)
				{
					builder.AppendFormat("{0}, ", rep);
				}
				// M.H. 7 Sep 2012 Fix for bug #120552
				else
				{
					builder.Append("null, ");
				}
			}

			string res = builder.ToString();

			if (string.IsNullOrEmpty(res))
				// null representations are not placed as properties in the parent object
				return null;
			else
				return string.Format("[ {0} ]", res.Substring(0, res.Length - 2));
		}

        /// <summary>
        /// Serializes an IDictionary of objects into json.
        /// </summary>
        /// <remarks>
        /// All values in the IDictionary are recursively serialized to json using the JsonFromObject method.
        /// </remarks>
        /// <param name="a">The IDictionary object which is to be serialized.</param>
        /// <returns>The result of the serialization.</returns>
        protected virtual string JsonFromIDictionary(IDictionary<string, object> a)
        {
            StringBuilder builder = new StringBuilder();
            foreach (var o in a)
            {
                string rep = JsonFromObject(o.Value);

                // null representations are not placed as properties in the parent object
                if (rep != null)
                {
                    builder.AppendFormat("{0}: {1}, ", o.Key, rep);
                }
            }

            string res = builder.ToString();

            if (string.IsNullOrEmpty(res))
                // null representations are not placed as properties in the parent object
                return null;
            else
                return string.Format("{{ {0} }}", res.Substring(0, res.Length - 2));
        }


        /// <summary>
        /// Serializes the internal model store into json.
        /// </summary>
        /// <param name="store">The model store.</param>
        /// <returns>The result of the serialization.</returns>
        protected virtual string JsonFromModelStore(IDictionary<string, object> store)
		{
			if (store.Count == 0)
				// null representations are not placed as properties in the parent object
				return null;

			StringBuilder builder = new StringBuilder();
			foreach (var kvp in store)
			{
				string representation;
				if (kvp.Value == null)
					// this value has explicitly been set to null so we should preserve it
					representation = JsonFromString(null);
				else
					representation = JsonFromObject(kvp.Value);

				// null representations are not placed as properties in the parent object
				if (representation != null)
				{
					builder.AppendFormat("{0}: {1}, ", kvp.Key, representation);
				}
			}

			string res = builder.ToString();

			if (string.IsNullOrEmpty(res))
				// null representations are not placed as properties in the parent object
				return null;
			else
				return string.Format("{{ {0} }}", res.Substring(0, res.Length - 2));
		}
		#endregion // JSON Render Helpers

		#region Set/Get Helpers Generic
		/// <summary>
		/// Sets a property value of arbitrary Type.
		/// </summary>
		/// <typeparam name="T">The Type of the property.</typeparam>
		/// <param name="property">The name of the property.</param>
		/// <param name="value">The value of the property.</param>
		protected void SetValue<T>(string property, T value)
		{
			if (_store.ContainsKey(property))
				_store[property] = value;
			else
				_store.Add(property, value);
		}

		/// <summary>
		/// Gets a property value of arbitrary Type.
		/// </summary>
		/// <typeparam name="T">The Type of the property.</typeparam>
		/// <param name="property">The name of the property.</param>
		/// <returns></returns>
		protected T GetValue<T>(string property)
		{
			if (_store.ContainsKey(property))
				return (T)_store[property];
			else
				return default(T);
		}

		/// <summary>
		/// Checks type for value of existing property. Returns false as well if non existing property.
		/// </summary>
		/// <typeparam name="T">The type of the property to be checked.</typeparam>
		/// <param name="property">The name of the property to be checked.</param>
		/// <returns></returns>
		protected bool ValidValueType<T>(string property)
		{
			if (_store.ContainsKey(property))
				return _store[property] is T;
			else
				return false;
		}
		#endregion // Set/Get Helpers

		#region Set/Get Helpers for serializable Types
		/// <summary>
		/// Sets a value to a string property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <param name="value">The value of the property.</param>
		protected void SetString(string property, string value)
		{
			SetValue<string>(property, value);
		}

		/// <summary>
		/// Gets the value of a string property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <returns>The value of the property</returns>
		protected string GetString(string property)
		{
			return GetValue<string>(property);
		}

		/// <summary>
		/// Sets a value to a bool property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <param name="value">The value of the property.</param>
		protected virtual void SetBool(string property, bool? value)
		{
			SetValue<bool?>(property, value);
		}

		/// <summary>
		/// Gets the value of a bool property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <returns>The value of the property</returns>
		protected bool? GetBool(string property)
		{
			return GetValue<bool?>(property);
		}

		/// <summary>
		/// Sets a value to an int property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <param name="value">The value of the property.</param>
		protected void SetInt(string property, int? value)
		{
			SetValue<int?>(property, value);
		}

		/// <summary>
		/// Gets the value of an int property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <returns>The value of the property</returns>
		protected int? GetInt(string property)
		{
			return GetValue<int?>(property);
		}

        /// <summary>
        /// Sets a value to a long property of the model.
        /// </summary>
        /// <param name="property">The property name.</param>
        /// <param name="value">The value of the property.</param>
        protected void SetLong(string property, long? value)
        {
            SetValue<long?>(property, value);
        }

        /// <summary>
        /// Gets the value of a long property of the model.
        /// </summary>
        /// <param name="property">The property name.</param>
        /// <returns>The value of the property</returns>
        protected long? GetLong(string property)
        {
            return GetValue<long?>(property);
        }

        /// <summary>
        /// Sets a value to a double property of the model.
        /// </summary>
        /// <param name="property">The property name.</param>
        /// <param name="value">The value of the property.</param>
        protected void SetDouble(string property, double? value)
		{
			SetValue<double?>(property, value);
		}

		/// <summary>
		/// Gets the value of a double property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <returns>The value of the property</returns>
		protected double? GetDouble(string property)
		{
			return GetValue<double?>(property);
		}

		/// <summary>
		/// Sets a value to a DateTime property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <param name="value">The value of the property.</param>
		protected void SetDateTime(string property, DateTime? value)
		{
			SetValue<DateTime?>(property, value);
		}

		/// <summary>
		/// Gets the value of a DateTime property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <returns>The value of the property</returns>
		protected DateTime? GetDateTime(string property)
		{
			return GetValue<DateTime?>(property);
		}

		/// <summary>
		/// Sets a value to an IEnumerable property of the model.
		/// </summary>
		/// <typeparam name="T">The Type of the property.</typeparam>
		/// <param name="property">The property name.</param>
		/// <param name="value">The value of the property.</param>
		protected void SetIEnumerable<T>(string property, T value) where T : IEnumerable, new()
		{
			SetValue<IEnumerable>(property, value);
		}

		/// <summary>
		/// Gets the value of an IEnumerable property of the model.
		/// If the value is null a new IEnumerable of Type T will be created.
		/// </summary>
		/// <typeparam name="T">The Type of the property.</typeparam>
		/// <param name="property">The property name.</param>
		/// <returns>The value of the property</returns>
		protected T GetIEnumerable<T>(string property) where T : IEnumerable, new()
		{
			T value = (T)GetValue<IEnumerable>(property);
			if (value == null)
			{
				value = new T();
				SetValue<T>(property, value);
			}

			return value;
		}

		/// <summary>
		/// Sets a value to an IModel property of the model.
		/// </summary>
		/// <typeparam name="T">The Type of the property.</typeparam>
		/// <param name="property">The property name.</param>
		/// <param name="value">The value of the property.</param>
		protected void SetModel<T>(string property, T value) where T : IModel, new()
		{
			SetValue<IModel>(property, value);
		}

		/// <summary>
		/// Gets the value of an IModel property of the model.
		/// If the value is null a new model of Type T will be created.
		/// </summary>
		/// <typeparam name="T">The Type of the property.</typeparam>
		/// <param name="property">The property name.</param>
		/// <returns>The value of the property.</returns>
		protected T GetModel<T>(string property) where T : IModel, new()
		{
			T value = (T)GetValue<IModel>(property);
			if (value == null)
			{
				value = new T();
				SetValue<T>(property, value);
			}

			return value;
		}


        /// <summary>
        /// Gets the value of an IModel property of the model.
        /// </summary>
        /// <typeparam name="T">The Type of the property.</typeparam>
        /// <param name="property">The property name.</param>
        /// <returns>The value of the property.</returns>
        protected T GetValueModel<T>(string property) where T : IModel
        {
            T value = (T)GetValue<IModel>(property);
            return value;
        }

		/// <summary>
		/// Gets the value of a string property whose values are the lowercase values of an Enum.
		/// </summary>
		/// <typeparam name="T">The Type of the property.</typeparam>
		/// <param name="property">The property name.</param>
		/// <returns>The value of the property.</returns>
		protected T? GetStringEnum<T>(string property) where T : struct
		{
			string val = GetString(property);
			return val == null ? null : (T?)Enum.Parse(typeof(T), val, true);
		}

		/// <summary>
		/// Sets the value of a string property whose values are the lowercase values of an Enum.
		/// </summary>
		/// <typeparam name="T">The Type of the property.</typeparam>
		/// <param name="property">The property name.</param>
		/// <param name="value">The property value.</param>
		protected void SetStringEnum<T>(string property, T? value) where T : struct
		{
			SetString(property, value == null ? null : value.ToString().ToLowerInvariant());
		}

        /// <summary>
        /// Sets the value of a string property whose values are the lowercase values of an Enum.
        /// </summary>
        /// <typeparam name="T">The Type of the property.</typeparam>
        /// <param name="property">The property name.</param>
        /// <param name="value">The property value.</param>
        protected void SetCamelizedStringEnum<T>(string property, T? value) where T : struct
        {
            SetString(property, value == null ? null : Camelize(value.ToString()));
        }

		/// <summary>
		/// Sets the value of a char property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <returns>The value of the property.</returns>
		protected char? GetChar(string property)
		{
			string val = GetString(property);
			return val == null ? null : (char?)val[0];
		}

		/// <summary>
		/// Gets the value of a char property of the model.
		/// </summary>
		/// <param name="property">The property name.</param>
		/// <param name="value">The property value.</param>
		protected void SetChar(string property, char? value)
		{
			SetString(property, value == null ? null : value.ToString());
		}

        /// <summary>
        /// Sets the value of a literal property of the model.
        /// </summary>
        /// <param name="property">The property name.</param>
        /// <returns>The value of the property.</returns>
        protected string GetJSLiteral(string property)
        {
            JsonModel o = GetValue<JsonModel>(property);
            return (o == null) ? null : o.Json;
        }

        /// <summary>
        /// Gets the value of a literal property of the model.
        /// </summary>
        /// <param name="property">The property name.</param>
        /// <param name="value">The property value.</param>
        protected void SetJSLiteral(string property, string value)
        {
			  SetValue<JsonModel>(property, (value == null) ? null : new JsonModel(value));
        }

        /// <summary>
        /// Converts the provided string to camel case.
        /// </summary>
        /// <param name="text">The string to convert.</param>
        /// <returns>The camel cased string.</returns>
        protected string Camelize(string text)
        {
            int index = 0;
            while (text[index] == '_')
            {
                index++;
            }

            string pre = text.Substring(0, index);
            string post = text.Substring(index);

            return pre + char.ToLower(post[0]) + post.Substring(1);
        }

        /// <summary>
        /// Transforms the data.
        /// </summary>
        /// <param name="fields">The fields.</param>
        /// <param name="data">The data.</param>
        /// <returns>JsonResult</returns>
        protected LargeJsonResult TransformData(List<string> fields, IQueryable data)
        {            
            List<object> result = new List<object>();
            LargeJsonResult jsonResult = new LargeJsonResult(result);
            Type recType = null;
            foreach (object record in data)
            {
                if (recType == null)
                {
                    recType = record.GetType();
                }

                Dictionary<string, object> d = new Dictionary<string, object>();
                foreach (string field in fields)
                {
                    PropertyInfo pi = recType.GetProperty(field);
                    d[field] = (pi.GetValue(record, new object[] { }));
                }
                result.Add(d);
            }
            jsonResult.Value = result;
            return jsonResult;
        }
		/// <summary>
		/// Return the store with all of the options
		/// </summary>
		protected IDictionary<string, object> Store
		{
			get { return _store; }
		}
		#endregion
		#endregion // Protected Methods

		#region Public Methods
		/// <summary>
		/// Serializes the object to JSON.
		/// </summary>
		/// <returns>A string of the objects representation in JSON format.</returns>
		public virtual string ToJson()
		{
			return JsonFromModelStore(this._store);
		}
		#endregion // Public Methods

		#region SetObjectInternal
		// method designed to set option dynamically externally. For example, while processing DataAnnotation attributes
		internal void SetObjectInternal(string name, object value)
		{
			if (value is string)
				this.SetString(name, (string)value);
			else if (value is bool)
				this.SetBool(name, (bool)value);
			else if (value is int)
				this.SetInt(name, (int)value);
			else if (value is double)
				this.SetDouble(name, (double)value);
			else if (value is DateTime)
				this.SetDateTime(name, (DateTime)value);
			else if (value is IModel)
				this.SetValue<IModel>(name, (IModel)value);
		}
		#endregion

		#region FilterEscapeInValue, SetStringWithEscapeFilter, GetStringWithEscapeFilter
		internal string FilterEscapeInValue(string value, bool onSet)
		{
			if (string.IsNullOrEmpty(value))
				return value;
			return value.Replace(onSet ? "\\" : "\\\\", onSet ? "\\\\" : "\\");
		}
		internal void SetStringWithEscapeFilter(string property, string value)
		{
			this.SetString(property, this.FilterEscapeInValue(value, true));
		}
		internal string GetStringWithEscapeFilter(string property)
		{
			return this.FilterEscapeInValue(this.GetString(property), false);
		}
        #endregion

        #region Members
        private IDictionary<string, object> _store = new OrderedDictionary<string, object>();

	    public ModelBase()
	    {
	        
	    }

        protected ModelBase(IHtmlHelper htmlHelper) 
            : base (htmlHelper)
        {
        }
        #endregion // Members

        protected void SetBrush(string property, string value)
        {
            SetValue<BrushJsonModel>(property, (value == null) ? null : new BrushJsonModel(value));
        }
    }
}
