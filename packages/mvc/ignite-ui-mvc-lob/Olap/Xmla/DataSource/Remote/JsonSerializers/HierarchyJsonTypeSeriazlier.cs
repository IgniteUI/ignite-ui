using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class HierarchyJsonTypeSeriazlier : JsonTypeSeriazlierBase<Hierarchy>
    {
        private HierarchyJsonTypeSeriazlier()
        {
        }

        private static HierarchyJsonTypeSeriazlier _instance = new HierarchyJsonTypeSeriazlier();
        public static HierarchyJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Hierarchy FromJsonObject(object o)
        {
            return new Hierarchy
            {
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                Description = (string)JsonSerializerUtils.GetObjectProperty(o, "d"),
                Name = (string)JsonSerializerUtils.GetObjectProperty(o, "n"),
                UniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "un"),
                AllMember = (string)JsonSerializerUtils.GetObjectProperty(o, "am"),
                DefaultMember = (string)JsonSerializerUtils.GetObjectProperty(o, "dm"),
                DimensionUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "dun"),
                HierarchyDisplayFolder = (string)JsonSerializerUtils.GetObjectProperty(o, "hdf"),
                HierarchyOrigin = (HierarchyOrigin)JsonSerializerUtils.GetObjectProperty(o, "ho")
            };
        }

        public override object ToJsonObject(Hierarchy o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Description);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "un", o.UniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "am", o.AllMember);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dm", o.DefaultMember);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dun", o.DimensionUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "hdf", o.HierarchyDisplayFolder);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "ho", o.HierarchyOrigin);
            return jsonObj;
        }
    }
}
