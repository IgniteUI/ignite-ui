using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class KpiJsonTypeSeriazlier : JsonTypeSeriazlierBase<Kpi>
    {
        private KpiJsonTypeSeriazlier()
        {
        }

        private static KpiJsonTypeSeriazlier _instance = new KpiJsonTypeSeriazlier();
        public static KpiJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Kpi FromJsonObject(object o)
        {
            return new Kpi
            {
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                Description = (string)JsonSerializerUtils.GetObjectProperty(o, "d"),
                Name = (string)JsonSerializerUtils.GetObjectProperty(o, "n"),
                UniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "un"),                
                KpiDisplayFolder = (string)JsonSerializerUtils.GetObjectProperty(o, "kdf"),
                MeasureGroupName = (string)JsonSerializerUtils.GetObjectProperty(o, "mgn"),
                KpiStatusGraphic = (string)JsonSerializerUtils.GetObjectProperty(o, "ksg"),
                KpiTrendGraphic = (string)JsonSerializerUtils.GetObjectProperty(o, "ktg"),
                ParentKpiName = (string)JsonSerializerUtils.GetObjectProperty(o, "pkn"),
                KpiGoal = (string)JsonSerializerUtils.GetObjectProperty(o, "kg"),
                KpiStatus = (string)JsonSerializerUtils.GetObjectProperty(o, "ks"),
                KpiTrend = (string)JsonSerializerUtils.GetObjectProperty(o, "kt"),
                KpiValue = (string)JsonSerializerUtils.GetObjectProperty(o, "kv"),
                KpiWeight = (string)JsonSerializerUtils.GetObjectProperty(o, "kw"),
            };
        }

        public override object ToJsonObject(Kpi o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Description);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "un", o.UniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "kdf", o.KpiDisplayFolder);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "mgn", o.MeasureGroupName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "ksg", o.KpiStatusGraphic);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "ktg", o.KpiTrendGraphic);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "pkn", o.ParentKpiName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "kg", o.KpiGoal);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "ks", o.KpiStatus);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "kt", o.KpiTrend);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "kv", o.KpiValue);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "kw", o.KpiWeight);
            return jsonObj;
        }
    }
}
