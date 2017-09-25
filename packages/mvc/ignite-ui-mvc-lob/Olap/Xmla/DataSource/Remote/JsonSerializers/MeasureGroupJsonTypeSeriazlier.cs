using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class MeasureGroupJsonTypeSeriazlier : JsonTypeSeriazlierBase<MeasureGroup>
    {
        private MeasureGroupJsonTypeSeriazlier()
        {
        }

        private static MeasureGroupJsonTypeSeriazlier _instance = new MeasureGroupJsonTypeSeriazlier();
        public static MeasureGroupJsonTypeSeriazlier Instance { get { return _instance; } }

        public override MeasureGroup FromJsonObject(object o)
        {
            return new MeasureGroup
            {
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                Description = (string)JsonSerializerUtils.GetObjectProperty(o, "d"),
                Name = (string)JsonSerializerUtils.GetObjectProperty(o, "n"),
                CatalogName = (string)JsonSerializerUtils.GetObjectProperty(o, "cn"),
                CubeName = (string)JsonSerializerUtils.GetObjectProperty(o, "cbn")
            };
        }

        public override object ToJsonObject(MeasureGroup o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Description);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "cn", o.CatalogName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "cbn", o.CubeName);
            return jsonObj;
        }
    }
}
