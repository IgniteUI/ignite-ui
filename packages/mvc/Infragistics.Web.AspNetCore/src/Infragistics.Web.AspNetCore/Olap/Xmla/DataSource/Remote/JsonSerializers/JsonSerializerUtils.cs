#if TINYCLR
using Infragistics.Olap.Core;
using System.Collections.Generic;
#else
using System.Collections.Generic;
using System.Linq;
#endif

namespace Infragistics.Olap
{
    internal static class JsonSerializerUtils
    {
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
