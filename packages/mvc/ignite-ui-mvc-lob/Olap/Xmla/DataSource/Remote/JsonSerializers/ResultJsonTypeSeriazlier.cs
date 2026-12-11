using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
using System.Collections.Generic;
namespace Infragistics.Olap
{
    internal class ResultJsonTypeSeriazlier : JsonTypeSeriazlierBase<Result>
    {
        private ResultJsonTypeSeriazlier()
        {
        }

        private static ResultJsonTypeSeriazlier _instance = new ResultJsonTypeSeriazlier();
        public static ResultJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Result FromJsonObject(object o)
        {
            bool isEmpty = (bool)JsonSerializerUtils.GetObjectProperty(o, "ie");
#if !TINYCLR && !MVC
            string sourceXml = (string)JsonSerializerUtils.GetObjectProperty(o, "sx");
#endif
            if (isEmpty)
            {
                return new Result 
                {
#if !TINYCLR && !MVC
                    SourceXml = sourceXml,
#endif
                    IsEmpty = true 
                };
            }
            else
            {
                IList<Axis> axes =
                    ArrayJsonSerializer.Instance.FromJsonArray(
                        (object[])JsonSerializerUtils.GetObjectProperty(o, "a"),
                        AxisJsonTypeSeriazlier.Instance);
                IList<Cell> cells =
                    ArrayJsonSerializer.Instance.FromJsonArray(
                        (object[])JsonSerializerUtils.GetObjectProperty(o, "c"),
                        CellJsonTypeSeriazlier.Instance);
                return new Result
                {
#if !TINYCLR && !MVC
                    SourceXml = sourceXml,
#endif
                    Axes = axes,
                    Cells = cells,
                };
            }
        }

        public override object ToJsonObject(Result o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "ie", o.IsEmpty);
#if !TINYCLR && !MVC
            JsonSerializerUtils.SetObjectProperty(jsonObj, "sx", o.SourceXml);
#endif
            if (!o.IsEmpty)
            {
                object[] axes = ArrayJsonSerializer.Instance.ToJsonArray(o.Axes, AxisJsonTypeSeriazlier.Instance);
                object[] cells = ArrayJsonSerializer.Instance.ToJsonArray(o.Cells, CellJsonTypeSeriazlier.Instance);

                JsonSerializerUtils.SetObjectProperty(jsonObj, "a", axes);
                JsonSerializerUtils.SetObjectProperty(jsonObj, "c", cells);
            }

            return jsonObj;
        }
    }
}
