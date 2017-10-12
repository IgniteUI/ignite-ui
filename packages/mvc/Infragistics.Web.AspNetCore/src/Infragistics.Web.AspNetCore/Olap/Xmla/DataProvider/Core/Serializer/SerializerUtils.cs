using System;
using System.Xml.Linq;
namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal static class SerializerUtils
    {
        public static string GetText(XElement element)
        {
            if (element != null)
            {
                return element.Value;
            }
            else
            {
                return null;
            }
        }

        public static string GetText(XAttribute attribute)
        {
            if (attribute != null)
            {
                return attribute.Value;
            }
            else
            {
                return null;
            }
        }

        public static bool GetBoolean(XElement element)
        {
            string value = GetText(element).ToLower();
            return value == "true";
        }

        public static DateTime GetDateTime(XElement element)
        {
            if (element != null && !string.IsNullOrEmpty(element.Value))
            {
                return ParseDate(element.Value);
            }
            else
            {
                return GetDefaultDate();
            }
        }

        private static DateTime ParseDate(string dateString)
        {
            var dateString_ = dateString;
            DateTime date;
#if TINYCLR
            date = (DateTime)Script.Literal(
@"(function (text) {
	var match = /^\s*(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(.*)$/.exec(text);
	if (!match) {
		throw 'Invalid textual date representation.';
	}

    var year = parseInt(match[1], 10);
    var month = parseInt(match[2], 10) - 1; //javascript months start from 0
    var day = parseInt(match[3], 10);
    var hours = parseInt(match[4], 10);
    var minutes = parseInt(match[5], 10);
    var seconds = parseInt(match[6], 10);
	
	return new Date(year, month, day, hours, minutes, seconds);
})(dateString_);");
#else
            date = DateTime.Parse(dateString_);
#endif
            return date;
        }

        private static DateTime GetDefaultDate()
        {
            DateTime date;
#if TINYCLR
            date = (DateTime)Script.Literal("new Date(2000, 0, 1)");
#else
            date = new DateTime(2000, 1, 1);
#endif
            return date;
        }
    }
}
