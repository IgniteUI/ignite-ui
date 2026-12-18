using Newtonsoft.Json;
using System.Collections.Generic;
using Infragistics.Olap.Core.Data;
using System;

namespace Infragistics.Olap
{
#if MVC
    internal class JsonRemoteResponseSerializer : IRemoteResponseSerializer
#else
    internal class JsonRemoteResponseSerializer : IRemoteResponseSerializer
#endif
    {
        public JsonRemoteResponseSerializer()
        {
         
        }

        public string SerializeResponse(object response, RemoteRequestType type)
        {
            switch (type)
            {
                case RemoteRequestType.DiscoverCatalogs:
                    return ArrayJsonSerializer.Instance.Serialize<Catalog>(
                        (IEnumerable<Catalog>)response,
                        CatalogJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverCubes:
                    return ArrayJsonSerializer.Instance.Serialize<Cube>(
                        (IEnumerable<Cube>)response,
                        CubeJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverDimensions:
                    return ArrayJsonSerializer.Instance.Serialize<Dimension>(
                        (IEnumerable<Dimension>)response,
                        DimensionJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverHierarchies:
                    return ArrayJsonSerializer.Instance.Serialize<Hierarchy>(
                        (IEnumerable<Hierarchy>)response,
                        HierarchyJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverLevels:
                    return ArrayJsonSerializer.Instance.Serialize<Level>(
                        (IEnumerable<Level>)response,
                        LevelJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverMeasures:
                    return ArrayJsonSerializer.Instance.Serialize<Measure>(
                        (IEnumerable<Measure>)response,
                        MeasureJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverMeasureGroups:
                    return ArrayJsonSerializer.Instance.Serialize<MeasureGroup>(
                        (IEnumerable<MeasureGroup>)response,
                        MeasureGroupJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverMeasureGroupDimensions:
                    return ArrayJsonSerializer.Instance.Serialize<MeasureGroupDimension>(
                        (IEnumerable<MeasureGroupDimension>)response,
                        MeasureGroupDimensionJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverMembers:
                    return ArrayJsonSerializer.Instance.Serialize<Member>(
                        (IEnumerable<Member>)response,
                        MemberJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverKpis:
                    return ArrayJsonSerializer.Instance.Serialize<Kpi>(
                        (IEnumerable<Kpi>)response,
                        KpiJsonTypeSeriazlier.Instance);
                case RemoteRequestType.ExecuteStatement:
                    return ResultJsonTypeSeriazlier.Instance.Serialize(
                        (Result)response);
                default:
                    throw new Exception("Unknown RemoteXmlaRequestType.");
            }
        }

        public object DeserializeResponse(string response, RemoteRequestType type)
        {
            switch (type)
            {
                case RemoteRequestType.DiscoverCatalogs:
                    return ArrayJsonSerializer.Instance.Deserialize<Catalog>(
                        response, 
                        CatalogJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverCubes:
                    return ArrayJsonSerializer.Instance.Deserialize<Cube>(
                        response,
                        CubeJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverDimensions:
                    return ArrayJsonSerializer.Instance.Deserialize<Dimension>(
                        response,
                        DimensionJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverHierarchies:
                    return ArrayJsonSerializer.Instance.Deserialize<Hierarchy>(
                        response, 
                        HierarchyJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverLevels:
                    return ArrayJsonSerializer.Instance.Deserialize<Level>(
                        response, 
                        LevelJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverMeasures:
                    return ArrayJsonSerializer.Instance.Deserialize<Measure>(
                        response, 
                        MeasureJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverMeasureGroups:
                    return ArrayJsonSerializer.Instance.Deserialize<MeasureGroup>(
                        response, 
                        MeasureGroupJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverMeasureGroupDimensions:
                    return ArrayJsonSerializer.Instance.Deserialize<MeasureGroupDimension>(
                        response, 
                        MeasureGroupDimensionJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverMembers:
                    return ArrayJsonSerializer.Instance.Deserialize<Member>(
                        response, 
                        MemberJsonTypeSeriazlier.Instance);
                case RemoteRequestType.DiscoverKpis:
                    return ArrayJsonSerializer.Instance.Deserialize<Kpi>(
                        response,
                        KpiJsonTypeSeriazlier.Instance);
                case RemoteRequestType.ExecuteStatement:
                    return ResultJsonTypeSeriazlier.Instance.Deserialize(
                        response);
                default:
                    throw new Exception("Unknown RemoteXmlaRequestType.");
            }
        }
    }
}
