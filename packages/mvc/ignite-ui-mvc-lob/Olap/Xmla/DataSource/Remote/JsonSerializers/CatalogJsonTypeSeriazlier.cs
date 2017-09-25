using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class CatalogJsonTypeSeriazlier : JsonTypeSeriazlierBase<Catalog>
    {
        private CatalogJsonTypeSeriazlier()
        {
        }

        private static CatalogJsonTypeSeriazlier _instance = new CatalogJsonTypeSeriazlier();
        public static CatalogJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Catalog FromJsonObject(object o)
        {
            return new Catalog
            {
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                Description = (string)JsonSerializerUtils.GetObjectProperty(o, "d"),
                Name = (string)JsonSerializerUtils.GetObjectProperty(o, "n"),
                UniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "un")
            };
        }

        public override object ToJsonObject(Catalog o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Description);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "un", o.UniqueName);
            return jsonObj;
        }
    }
}
