using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Linq.Expressions;
using System.ComponentModel;
using System.Reflection;

namespace Infragistics.Web.Mvc
{
	internal static class HelperExtensions
	{
		#region GetNameValueFromExpression
		/// <summary>
		/// Generates a name and extracts the value for this expression from the model.
		/// </summary>
		/// <typeparam name="TModel">The type of the helper model.</typeparam>
		/// <typeparam name="TValue">The type of the expression property.</typeparam>
		/// <param name="helper">The HtmlHelper object.</param>
		/// <param name="expression">The expression for which a name should be generated.</param>
		/// <param name="name">When this method returns, contains the name.</param>
		/// <param name="value">When this method returns, contains the value of type TValue.</param>
		internal static void GetNameValueFromExpression<TModel, TValue>(this HtmlHelper<TModel> helper,
			Expression<Func<TModel, TValue>> expression, out string name, out object value)
		{
			string expressionText = ExpressionHelper.GetExpressionText(expression);
			//expand the name with the template property path if one is used
			name = helper.GetFullName(expressionText);

			ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expression, helper.ViewData);
			if (metadata.Model != null)
			{
				value = (TValue)metadata.Model;
			}
			else
			{
				value = default(TValue);
			}
		}
		#endregion

		#region GenerateSequentialID
		/// <summary>
		/// Generates a sequential id of the type prefix + index, starting from the index 1.
		/// </summary>
		/// <remarks>
		/// Ids will be sequential only for the instance of HtmlHelper supplied.
		/// Invoking this method on a new instance will start from the beginning.
		/// </remarks>
		/// <param name="helper"></param>
		/// <param name="prefix"></param>
		/// <returns></returns>
		internal static string GenerateSequentialID(this HtmlHelper helper, string prefix)
		{
			if(string.IsNullOrEmpty(prefix))
				//this exception text is not localized as it should never be shown to developers
				throw new ArgumentException("Prefix should not be null or empty.");

			string viewDataKey = "__ig__" + prefix + "_helper_counter";

			int nextIdIndex;
            // K.D. May 7th, 2013 Bug #138568 The current HTTP context should be used instead of
            // helper.ViewData because with partial views and template views the ViewData is not persisted
            if (HttpContext.Current.Items.Contains(viewDataKey))
			{
                nextIdIndex = (int)HttpContext.Current.Items[viewDataKey] + 1;
			}
			else
			{
				nextIdIndex = 1;
			}

            HttpContext.Current.Items[viewDataKey] = nextIdIndex;

			return prefix + nextIdIndex;
		}
		#endregion

		#region GetDataAnnotationAttributes
		/// <summary>
		/// Gets data annotation attribute associated with field
		/// </summary>
		/// <param name="helper"></param>
		/// <param name="name">Name of field/property of model</param>
		/// <returns>Array of attributes</returns>
		internal static object[] GetDataAnnotationAttributes(this HtmlHelper helper, string name)
		{
			if (string.IsNullOrEmpty(name))
				return null;
			string[] names = null;
			int i = 0;
			if (name.IndexOf('.') > 0)
			{
				names = name.Split('.');
				name = names[0];
			}
			System.Reflection.PropertyInfo info = HelperExtensions.GetProp(helper.ViewData.ModelMetadata.ModelType, name);
			while (names != null && info != null && ++i < names.Length)
			{
				info = HelperExtensions.GetProp(info.PropertyType, names[i]);
			}
			if (info == null)
				return null;//throw new ArgumentException("Property was not found.");
			return info.GetCustomAttributes(true);
		}
		private static System.Reflection.PropertyInfo GetProp(Type type, string name)
		{
			System.Reflection.PropertyInfo info = null;
			try
			{
				// try to get explicit property
				info = type.GetProperty(name);
			}
			catch
			{
			}
			if (info == null) try
			{
				// try to get first item in array
				Type[] types = type.GetGenericArguments();
				if (types != null && types.Length > 0)
					info = types[0].GetProperty(name);
			}
			catch
			{
			}
			return info;
		}
		#endregion

		#region GetFullName
		internal static string GetFullName(this HtmlHelper helper, string name)
		{
			return helper.ViewContext.ViewData.TemplateInfo.GetFullHtmlFieldName(name);
		}
		#endregion

		#region TryParse
     // note we need this for anything lower than CLR 4
        public static bool TryParse<T>(this Enum anEnum, string val, out T result)
        {
            result = default(T);
            if (Enum.IsDefined(typeof(T), val))
            {
                TypeConverter converter = TypeDescriptor.GetConverter(typeof(T));
                result = (T)converter.ConvertFromString(val);
                return true;
            }
            return false;
        }
		#endregion

        #region AnonymousObjectToAttributes
        /// <summary>
        /// Converts an anonymous object to a dictonary, while also converting underscores (_) in property names to hyphens (-).
        /// Replacement/proxy for AnonymousObjectToHtmlAttributes (not available in MVC2).
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="anonymousObj">Object with settings, mainly used for HTML attributes.</param>
        /// <returns>Dictionary with keys with underscore characters replaced by hyphens</returns>
        internal static IDictionary<string, object> AnonymousObjectToAttributes(this HtmlHelper helper, object anonymousObj)
        {
#if CLR2
            // MVC2 build flag
            Dictionary<string, object> result = new Dictionary<string,object>();
            if (anonymousObj != null)
            {
                Type t = anonymousObj.GetType();
                PropertyInfo[] pi = t.GetProperties();
                foreach (PropertyInfo p in pi)
                {
                    result.Add(p.Name.Replace('_', '-'), p.GetValue(anonymousObj, null));
                }
            }
            return result;
#else
            return HtmlHelper.AnonymousObjectToHtmlAttributes(anonymousObj);
#endif
        }
        #endregion
	}
}