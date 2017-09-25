using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class LevelJsonTypeSeriazlier : JsonTypeSeriazlierBase<Level>
    {
        private LevelJsonTypeSeriazlier()
        {
        }

        private static LevelJsonTypeSeriazlier _instance = new LevelJsonTypeSeriazlier();
        public static LevelJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Level FromJsonObject(object o)
        {
            return new Level
            {
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                Description = (string)JsonSerializerUtils.GetObjectProperty(o, "d"),
                Name = (string)JsonSerializerUtils.GetObjectProperty(o, "n"),
                UniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "un"),
                Depth = (int)JsonSerializerUtils.GetObjectProperty(o, "d"),
                DimensionUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "dun"),
                HierarchyUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "hun"),
                LevelOrderingProperty = (string)JsonSerializerUtils.GetObjectProperty(o, "lop"),
                LevelOrigin = (int)JsonSerializerUtils.GetObjectProperty(o, "lo"),
                MembersCount = (int)JsonSerializerUtils.GetObjectProperty(o, "mc"),
            };
        }

        public override object ToJsonObject(Level o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Description);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "un", o.UniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Depth);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dun", o.DimensionUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "hun", o.HierarchyUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "lop", o.LevelOrderingProperty);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "lo", o.LevelOrigin);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "mc", o.MembersCount);
            return jsonObj;
        }
    }
}
