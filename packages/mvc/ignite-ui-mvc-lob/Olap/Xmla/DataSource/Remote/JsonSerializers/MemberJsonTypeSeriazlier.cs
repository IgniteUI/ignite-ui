using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class MemberJsonTypeSeriazlier : JsonTypeSeriazlierBase<Member>
    {
        private MemberJsonTypeSeriazlier()
        {
        }

        private static MemberJsonTypeSeriazlier _instance = new MemberJsonTypeSeriazlier();
        public static MemberJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Member FromJsonObject(object o)
        {
            int? nullValue = null;
            var scope = (string)JsonSerializerUtils.GetObjectProperty(o, "s");
            return new Member
            {
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                Description = (string)JsonSerializerUtils.GetObjectProperty(o, "d"),
                Name = (string)JsonSerializerUtils.GetObjectProperty(o, "n"),
                UniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "un"),
                CatalogName = (string)JsonSerializerUtils.GetObjectProperty(o, "cn"),
                ChildrenCardinality = (int)JsonSerializerUtils.GetObjectProperty(o, "cc"),
                CubeName = (string)JsonSerializerUtils.GetObjectProperty(o, "cbn"),
                DimensionUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "dun"),
                HierarchyUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "hun"),
                LevelDepth = (int)JsonSerializerUtils.GetObjectProperty(o, "ld"),
                LevelUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "lun"),
                MemberType = (MemberType)JsonSerializerUtils.GetObjectProperty(o, "mt"),
                ParentLevel = (int)JsonSerializerUtils.GetObjectProperty(o, "pl"),
                ParentUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "pun"),
                Scope = scope == null ? nullValue : (int?)int.Parse(scope),
            };
        }

        public override object ToJsonObject(Member o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Description);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "un", o.UniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "cn", o.CatalogName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "cc", o.ChildrenCardinality);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "cbn", o.CubeName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dun", o.DimensionUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "hun", o.HierarchyUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "ld", o.LevelDepth);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "lun", o.LevelUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "mt", o.MemberType);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "pl", o.ParentLevel);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "pun", o.ParentUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "s", o.Scope);
            return jsonObj;
        }
    }
}
