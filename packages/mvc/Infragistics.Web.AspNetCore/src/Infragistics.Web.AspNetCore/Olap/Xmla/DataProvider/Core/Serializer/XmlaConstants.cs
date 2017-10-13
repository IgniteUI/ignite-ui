namespace Infragistics.Olap.Xmla.Core.Serializer
{
    /// <summary>
    /// Exposes constant values used when requests against XMLA service are formed.
    /// </summary>    
#if TINYCLR
    [System.Runtime.CompilerServices.WidgetModule("OlapDataSource")]
#endif
    internal static class XmlaConstants
    {
        public const string SchemaCatalogsStringConstant = "DBSCHEMA_CATALOGS";
        public const string SchemaCubesStringConstant = "MDSCHEMA_CUBES";
        public const string RestrictionListStringConstant = "RestrictionList";
        public const string PropertyListStringConstant = "PropertyList";
        public const string DataSourceInfoStringConstant = "DataSourceInfo";
        public const string CatalogPropertyNameStringConstant = "Catalog";
        public const string SchemaNameStringConstant = "SCHEMA_NAME";
        public const string RowStringConstant = "row";
        public const string DescriptionStringConstant = "DESCRIPTION";
        public const string CubeStringConstant = "CUBE";
        public const string DimensionStringConstant = "DIMENSION";
        public const string SchemaDimensionsStringConstant = "MDSCHEMA_DIMENSIONS";
        public const string SchemaMeasureGroupsStringConstant = "MDSCHEMA_MEASUREGROUPS";
        public const string MeasureGroupNameStringConstant = "MEASUREGROUP_NAME";
        public const string MeasureGroupCaptionStringConstant = "MEASUREGROUP_CAPTION";
        public const string SchemaMeasureGroupDimensionsStringConstant = "MDSCHEMA_MEASUREGROUP_DIMENSIONS";
        public const string DimensionNameStringConstant = "DIMENSION_NAME";
        public const string DimensionUniqueNameStringConstant = "DIMENSION_UNIQUE_NAME";
        public const string DimensionCaptionStringConstant = "DIMENSION_CAPTION";
        public const string SchemaMeasuresStringConstant = "MDSCHEMA_MEASURES";
        public const string MeasureNameStringConstant = "MEASURE_NAME";
        public const string MeasureUniqueNameStringConstant = "MEASURE_UNIQUE_NAME";
        public const string MeasureCaptionStringConstant = "MEASURE_CAPTION";
        public const string MeasureAggregatorStringConstant = "MEASURE_AGGREGATOR";
        public const string DimensionTypeStringConstant = "DIMENSION_TYPE";
        public const string SchemaHierarchiesStringConstant = "MDSCHEMA_HIERARCHIES";
        public const string HierarchyNameStringConstant = "HIERARCHY_NAME";
        public const string HierarchyUniqueNameStringConstant = "HIERARCHY_UNIQUE_NAME";
        public const string HierarchyCaptionStringConstant = "HIERARCHY_CAPTION";
        public const string HierarchyOriginStringConstant = "HIERARCHY_ORIGIN";
        public const string DefaultMemberStringConstant = "DEFAULT_MEMBER";
        public const string AllMemberStringConstant = "ALL_MEMBER";
        public const string LevelNameStringConstant = "LEVEL_NAME";
        public const string LevelCaptionStringConstant = "LEVEL_CAPTION";
        public const string LevelUniqueNameStringConstant = "LEVEL_UNIQUE_NAME";
        public const string LevelNumberStringConstant = "LEVEL_NUMBER";
        public const string LevelCardinalityStringConstant = "LEVEL_CARDINALITY";
        public const string SchemaLevelsStringConstant = "MDSCHEMA_LEVELS";
        public const string SchemaMembersStringConstant = "MDSCHEMA_MEMBERS";
        public const string TreeOpStringConstant = "TREE_OP";
        public const string MemberNameStringConstant = "MEMBER_NAME";
        public const string MemberUniqueNameStringConstant = "MEMBER_UNIQUE_NAME";
        public const string MemberCaptionStringConstant = "MEMBER_CAPTION";
        public const string ParentUniqueNameStringConstant = "PARENT_UNIQUE_NAME";
        public const string ChildrenCardinalityStringConstant = "CHILDREN_CARDINALITY";
        public const string DefaultFormatStringConstant = "DEFAULT_FORMAT_STRING";
        public const string HierarchyDisplayFolderStringConstant = "HIERARCHY_DISPLAY_FOLDER";
        public const string ScopeStringConstant = "SCOPE";
    }
}
