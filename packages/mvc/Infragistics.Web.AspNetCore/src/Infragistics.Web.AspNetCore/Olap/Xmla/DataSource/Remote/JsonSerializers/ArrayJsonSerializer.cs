using System.Collections.Generic;
using System.Text;

#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
#endif

namespace Infragistics.Olap
{
    internal class ArrayJsonSerializer
    {
        private ArrayJsonSerializer()
        {
        }

        private static ArrayJsonSerializer _instance = new ArrayJsonSerializer();
        public static ArrayJsonSerializer Instance { get { return _instance; } }

        public IList<T> Deserialize<T>(
            string s, 
            IJsonTypeSerializer<T> jsonSerializer)
        {
            object[] arr = (object[])JsonSerializerUtils.Parse(s);
            return this.FromJsonArray(arr, jsonSerializer);
        }

        public string Serialize<T>(
            IEnumerable<T> items,
            IJsonTypeSerializer<T> jsonSerializer)
        {
            object[] resArr = this.ToJsonArray(items, jsonSerializer);
            return JsonSerializerUtils.Stringify(resArr);
        }

        public IList<T> FromJsonArray<T>(object[] arr, IJsonTypeSerializer<T> jsonSerializer)
        {
            List<T> result = new List<T>();
            for (int i = 0; i < arr.Length; i++)
            {
                var o = arr[i];
                result.Add(jsonSerializer.FromJsonObject(o));
            }

            return result;
        }

        public object[] ToJsonArray<T>(IEnumerable<T> list, IJsonTypeSerializer<T> jsonSerializer)
        {
            T[] arr = list.ToArray();
            object[] resArr = new object[arr.Length];

            for (int i = 0; i < arr.Length; i++)
            {
                resArr[i] = jsonSerializer.ToJsonObject(arr[i]);
            }

            return resArr;
        }
    }
}
