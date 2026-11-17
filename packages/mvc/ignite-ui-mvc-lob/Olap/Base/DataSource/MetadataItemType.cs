namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapMetadataTreeItemType")]
#endif

    internal enum MetadataTreeItemType
    {
        Cube,
        Dimension,
        Group,
        UserDefinedHierarchy,
        SystemEnabledHierarchy,
        ParentChildHierarchy,
        Measure,
        Level1,
        Level2,
        Level3,
        Level4,
        Level5,
        KpiRoot,
        Kpi,
        KpiValue,
        KpiGoal,
        KpiStatus,
        KpiTrend,
        KpiWeight,
    }
}
