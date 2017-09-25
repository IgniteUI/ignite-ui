using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
using System.Collections.Generic;
namespace Infragistics.Olap
{
    internal class AxisJsonTypeSeriazlier : JsonTypeSeriazlierBase<Axis>
    {
        private AxisJsonTypeSeriazlier()
        {
        }

        private static AxisJsonTypeSeriazlier _instance = new AxisJsonTypeSeriazlier();
        public static AxisJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Axis FromJsonObject(object o)
        {
            string name = (string)JsonSerializerUtils.GetObjectProperty(o, "n");
            IList<Tuple> tuples =
                    ArrayJsonSerializer.Instance.FromJsonArray(
                        (object[])JsonSerializerUtils.GetObjectProperty(o, "t"),
                        TupleJsonTypeSeriazlier.Instance);

            int tupleSize = 0;
            if (tuples.Count > 0)
            {
                tupleSize = tuples[0].Members.Count;
            }
            return new Axis(tuples, tupleSize) { Name = name };
        }

        public override object ToJsonObject(Axis o)
        {
            object[] tuples = ArrayJsonSerializer.Instance.ToJsonArray(o.Tuples, TupleJsonTypeSeriazlier.Instance);

            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "t", tuples);
            return jsonObj;
        }
    }
}
