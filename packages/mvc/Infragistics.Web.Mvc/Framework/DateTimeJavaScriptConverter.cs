using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web.Script.Serialization;

namespace Infragistics.Web.Mvc
{
    public class DateTimeJsonConverter : JavaScriptConverter
    {
        public override object Deserialize(IDictionary<string, object> dictionary, Type type, JavaScriptSerializer serializer)
        {
            return new JavaScriptSerializer().ConvertToType(dictionary, type);
        }

        public override IDictionary<string, object> Serialize(object obj, JavaScriptSerializer serializer)
        {
            Dictionary<string, object> result = new Dictionary<string, object>();
            if (obj == null)
            {
                return result;
            }

            var date = (DateTime)obj;
            var dateStr = string.Format(
                "new Date({0}, {1}, {2}, {3}, {4}, {5}, {6})",
                date.Year, date.Month - 1, date.Day, date.Hour, date.Minute, date.Second, date.Millisecond);


            return new Dictionary<string, object> { { "", dateStr } }; 
        }

        public override IEnumerable<Type> SupportedTypes
        {
            get { return new[] { typeof(DateTime) }; }
        }
    }
}
