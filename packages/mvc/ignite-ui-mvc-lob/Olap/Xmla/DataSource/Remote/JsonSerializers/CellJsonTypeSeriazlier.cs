using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class CellJsonTypeSeriazlier : JsonTypeSeriazlierBase<Cell>
    {
        private CellJsonTypeSeriazlier()
        {
        }

        private static CellJsonTypeSeriazlier _instance = new CellJsonTypeSeriazlier();
        public static CellJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Cell FromJsonObject(object o)
        {
            return new Cell
            {
                CellOrdinal = (int)JsonSerializerUtils.GetObjectProperty(o, "co"),
                Properties = JsonSerializerUtils.GetObjectDictionaryProperty(o, "p")
            };
        }

        public override object ToJsonObject(Cell o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "co", o.CellOrdinal);
            JsonSerializerUtils.SetObjectDictionaryProperty(jsonObj, "p", o.Properties);
            return jsonObj;
        }
    }
}
