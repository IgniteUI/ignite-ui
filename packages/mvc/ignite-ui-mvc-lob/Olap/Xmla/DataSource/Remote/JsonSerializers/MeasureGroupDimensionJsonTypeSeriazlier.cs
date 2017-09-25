using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class MeasureGroupDimensionJsonTypeSeriazlier : JsonTypeSeriazlierBase<MeasureGroupDimension>
    {
        private MeasureGroupDimensionJsonTypeSeriazlier()
        {
        }

        private static MeasureGroupDimensionJsonTypeSeriazlier _instance = new MeasureGroupDimensionJsonTypeSeriazlier();
        public static MeasureGroupDimensionJsonTypeSeriazlier Instance { get { return _instance; } }

        public override MeasureGroupDimension FromJsonObject(object o)
        {
            return new MeasureGroupDimension
            {
                CatalogName = (string)JsonSerializerUtils.GetObjectProperty(o, "cn"),
                CubeName = (string)JsonSerializerUtils.GetObjectProperty(o, "cbn"),
                DimensionCardinality = (CardinalityType)JsonSerializerUtils.GetObjectProperty(o, "dc"),
                DimensionGranularity = (string)JsonSerializerUtils.GetObjectProperty(o, "dg"),
                DimensionPath = (string)JsonSerializerUtils.GetObjectProperty(o, "dap"),
                DimensionUniqueName = (string)JsonSerializerUtils.GetObjectProperty(o, "dun"),
                IsDimensionVisible = (bool)JsonSerializerUtils.GetObjectProperty(o, "idv"),
                IsFactDimension = (bool)JsonSerializerUtils.GetObjectProperty(o, "iafd"),
                MeasureGroupCardinality = (CardinalityType)JsonSerializerUtils.GetObjectProperty(o, "mgc"),
                MeasureGroupName = (string)JsonSerializerUtils.GetObjectProperty(o, "mgn"),
            };
        }

        public override object ToJsonObject(MeasureGroupDimension o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "cn", o.CatalogName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "cbn", o.CubeName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dc", o.DimensionCardinality);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dg", o.DimensionGranularity);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dap", o.DimensionPath);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "dun", o.DimensionUniqueName);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "idv", o.IsDimensionVisible);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "iafd", o.IsFactDimension);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "mgc", o.MeasureGroupCardinality);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "mgn", o.MeasureGroupName);
            return jsonObj;
        }
    }
}
