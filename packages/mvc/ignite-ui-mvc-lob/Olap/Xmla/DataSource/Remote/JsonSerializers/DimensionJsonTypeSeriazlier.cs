using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
using System;
namespace Infragistics.Olap
{
    internal class DimensionJsonTypeSeriazlier : JsonTypeSeriazlierBase<Dimension>
    {
        private DimensionJsonTypeSeriazlier()
        {
        }

        private static DimensionJsonTypeSeriazlier _instance = new DimensionJsonTypeSeriazlier();
        public static DimensionJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Dimension FromJsonObject(object o)
        {
            return new Dimension
            {
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                Description = (string)JsonSerializerUtils.GetObjectProperty(o, "d"),
                Name = (string)JsonSerializerUtils.GetObjectProperty(o, "n"),
                UniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "un"),
                DimensionType = (DimensionType)JsonSerializerUtils.GetObjectProperty(o, "dt"),
            };
        }

        public override object ToJsonObject(Dimension o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Description);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "un", o.UniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dt", o.DimensionType);
            return jsonObj;
        }
    }
}
