using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class MeasureJsonTypeSeriazlier : JsonTypeSeriazlierBase<Measure>
    {
        private MeasureJsonTypeSeriazlier()
        {
        }

        private static MeasureJsonTypeSeriazlier _instance = new MeasureJsonTypeSeriazlier();
        public static MeasureJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Measure FromJsonObject(object o)
        {
            return new Measure
            {
                Caption = (string)JsonSerializerUtils.GetObjectProperty(o, "c"),
                Description = (string)JsonSerializerUtils.GetObjectProperty(o, "d"),
                Name = (string)JsonSerializerUtils.GetObjectProperty(o, "n"),
                UniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "un"),
                AggregatorType = (AggregatorType)JsonSerializerUtils.GetObjectProperty(o, "at"),
                DefaultFormatString = (string)JsonSerializerUtils.GetObjectProperty(o, "dfs"),
                MeasureDisplayFolder = (string)JsonSerializerUtils.GetObjectProperty(o, "mdf"),
                MeasureGroupName = (string)JsonSerializerUtils.GetObjectProperty(o, "mgn")
            };
        }

        public override object ToJsonObject(Measure o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "c", o.Caption);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "d", o.Description);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "n", o.Name);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "un", o.UniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "at", o.AggregatorType);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dfs", o.DefaultFormatString);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "mdf", o.MeasureDisplayFolder);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "mgn", o.MeasureGroupName);
            return jsonObj;
        }
    }
}
