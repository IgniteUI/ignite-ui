#if TINYCLR
using Infragistics.Olap.Core;
using System.Collections.Generic;
#else
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
#endif

namespace Infragistics.Olap
{
    internal static class JsonSerializerUtils
    {
        // Not JsonConvert: it applies the app's JsonConvert.DefaultSettings, which must not change what the client reads.
        // Dates are written as "\/Date(ms)\/", as the MVC wrappers write them, and strings that look like dates stay strings.
        private static readonly JsonSerializerSettings Settings = new JsonSerializerSettings
        {
            DateFormatHandling = DateFormatHandling.MicrosoftDateFormat,
            DateParseHandling = DateParseHandling.None,
            DateTimeZoneHandling = DateTimeZoneHandling.Utc
        };

        /// <summary>
        /// Reads JSON into what the type serializers work with: dictionaries, arrays and values.
        /// </summary>
        public static object Parse(string json)
        {
            using (JsonTextReader reader = new JsonTextReader(new StringReader(json)))
            {
                return ToPlainObject(JsonSerializer.Create(Settings).Deserialize<JToken>(reader));
            }
        }

        /// <summary>
        /// Writes the dictionaries, arrays and values of the type serializers as JSON.
        /// </summary>
        public static string Stringify(object value)
        {
            using (StringWriter writer = new StringWriter(CultureInfo.InvariantCulture))
            {
                JsonSerializer.Create(Settings).Serialize(writer, value);
                return writer.ToString();
            }
        }

        private static object ToPlainObject(JToken token)
        {
            if (token is JObject jsonObject)
            {
                return jsonObject.Properties().ToDictionary(p => p.Name, p => ToPlainObject(p.Value));
            }

            if (token is JArray jsonArray)
            {
                return jsonArray.Select(ToPlainObject).ToArray();
            }

            // The type serializers unbox integers as int; Json.NET reads them as long.
            object value = (token as JValue)?.Value;
            return value is long number && number >= int.MinValue && number <= int.MaxValue ? (int)number : value;
        }

        public static object CreateObject()
        {
#if TINYCLR
            return jQueryUtils.CreateJavascriptObject();
#else
            return new Dictionary<string, object>();
#endif
        }

        public static object GetObjectProperty(object o, string property)
        {
#if TINYCLR
            return jQueryUtils.GetJavascriptObjectProperty(o, property);
#else
            return ((Dictionary<string, object>)o)[property];
#endif
        }

        public static void SetObjectProperty(object o, string property, object value)
        {
#if TINYCLR
            jQueryUtils.SetJavascriptObjectProperty(o, property, value);
#else
            ((Dictionary<string, object>)o)[property] = value;
#endif
        }

        public static Dictionary<string, object> GetObjectDictionaryProperty(object o, string property)
        {
#if TINYCLR
            return
                jQueryUtils.ConvertToObjectDictionary(
                    jQueryUtils.GetJavascriptObjectProperty(o, property));
#else
            return (Dictionary<string, object>)((Dictionary<string, object>)o)[property];
#endif
        }

        public static void SetObjectDictionaryProperty(object o, string property, Dictionary<string, object> value)
        {
#if TINYCLR
            var obj = jQueryUtils.ConvertFromObjectDictionary(value);
            jQueryUtils.SetJavascriptObjectProperty(o, property, obj);
#else
            ((Dictionary<string, object>)o)[property] = value;
#endif
        }

        public static Dictionary<string, string> GetStringDictionaryProperty(object o, string property)
        {
#if TINYCLR
            return
                jQueryUtils.ConvertToStringDictionary(
                    jQueryUtils.GetJavascriptObjectProperty(o, property));
#else
            var v = (Dictionary<string, object>)((Dictionary<string, object>)o)[property];
            if (v == null)
            {
                return null;
            }

            return v.ToDictionary(item => item.Key, item => (string)item.Value);
#endif
        }

        public static void SetStringDictionaryProperty(object o, string property, Dictionary<string, string> value)
        {
#if TINYCLR
            var obj = jQueryUtils.ConvertFromStringDictionary(value);
            jQueryUtils.SetJavascriptObjectProperty(o, property, obj);
#else
            ((Dictionary<string, object>)o)[property] = value;
#endif
        }
    }
}
