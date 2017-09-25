using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class AxisMemberJsonTypeSeriazlier : JsonTypeSeriazlierBase<AxisMember>
    {
        private AxisMemberJsonTypeSeriazlier()
        {
        }

        private static AxisMemberJsonTypeSeriazlier _instance = new AxisMemberJsonTypeSeriazlier();
        public static AxisMemberJsonTypeSeriazlier Instance { get { return _instance; } }

        public override AxisMember FromJsonObject(object o)
        {
            return new AxisMember
            {
                HierarchyUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "hun"),
                UniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "un"),
                LevelUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "lun"),
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                LevelNumber = (int)JsonSerializerUtils.GetObjectProperty(o, "ln"),
                DisplayInfo = (uint)JsonSerializerUtils.GetObjectProperty(o, "di"),
                Properties = JsonSerializerUtils.GetStringDictionaryProperty(o, "p")
            };
        }

        public override object ToJsonObject(AxisMember o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "hun", o.HierarchyUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "un", o.UniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "lun", o.LevelUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "ln", o.LevelNumber);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "di", o.DisplayInfo);
            JsonSerializerUtils.SetStringDictionaryProperty(jsonObj, "p", o.Properties);
            return jsonObj;
        }
    }
}
