using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
using System;
namespace Infragistics.Olap
{
    internal class CubeJsonTypeSeriazlier : JsonTypeSeriazlierBase<Cube>
    {
        private CubeJsonTypeSeriazlier()
        {
        }

        private static CubeJsonTypeSeriazlier _instance = new CubeJsonTypeSeriazlier();
        public static CubeJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Cube FromJsonObject(object o)
        {
            return new Cube
            {
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                Description = (string)JsonSerializerUtils.GetObjectProperty(o, "d"),
                Name = (string)JsonSerializerUtils.GetObjectProperty(o, "n"),
                CatalogName = (string)JsonSerializerUtils.GetObjectProperty(o, "cn"),
                CubeType = (CubeType)JsonSerializerUtils.GetObjectProperty(o, "ct"),
                LastProcessed = (DateTime)JsonSerializerUtils.GetObjectProperty(o, "lp"),
                LastUpdated = (DateTime)JsonSerializerUtils.GetObjectProperty(o, "lu")
            };
        }

        public override object ToJsonObject(Cube o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Description);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "cn", o.CatalogName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "ct", o.CubeType);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "lp", o.LastProcessed);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "lu", o.LastUpdated);
            return jsonObj;
        }
    }
}
