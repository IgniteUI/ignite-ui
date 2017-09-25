namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Returned by Type to determine if the <see cref="Cube"/> represents a dimension or a cube. 
    /// </summary>
    public enum CubeType
    {
        /// <summary>
        /// The <see cref="Cube"/> represents a cube
        /// </summary>
        Cube,

        /// <summary>
        /// The <see cref="Cube"/> represents a dimension cube
        /// </summary>
        Dimension,

        /// <summary>
        /// It cannot be determined if the provider has specified that the <see cref="Cube"/> represents a cube or a dimension.
        /// </summary>
        Unknown
    }

    /// <summary>
    /// Represents the scope type of a <see cref="KeyPerformanceIndicator"/>. 
    /// </summary>
    public enum ScopeType
    {
        /// <summary>
        /// It cannot be determined the scope of the <see cref="KeyPerformanceIndicator"/> .
        /// </summary>
        Unknown = 0,

        /// <summary>
        /// The scope of the <see cref="KeyPerformanceIndicator"/> is global.
        /// </summary>
        Global = 1,

        /// <summary>
        /// The scope of the <see cref="KeyPerformanceIndicator"/> is session.
        /// </summary>
        Session = 2
    }

    /// <summary>
    /// Represents the dimension type of a <see cref="Dimension"/> 
    /// </summary>
    public enum DimensionType 
    {
        /// <summary>
        /// Describes a dimension with an unknown or unspecified type. 
        /// </summary>
        Unknown = 0,

        /// <summary>
        /// Indicates that a dimension refers to time (for example, year, month, week, day). 
        /// </summary>
        Time = 1,

        /// <summary>
        /// Describes a dimension that contains measures. 
        /// </summary>
        Measure = 2,

        /// <summary>
        /// Describes a dimension of the default dimension type, which is used for dimensions that are not time dimensions or measure dimensions.  
        /// </summary>
        Other = 3,

        /// <summary>
        /// Describes a dimension that contains quantitative elements (for example, income level, or number of children).  
        /// </summary>
        Quantitative = 5,

        /// <summary>
        /// Describes a dimension that contains an accounts structure with parent-child relationships. 
        /// </summary>
        Accounts = 6,

        /// <summary>
        /// Describes a dimension that contains customer information. The lowest level represents individual customers. 
        /// </summary>
        Customers = 7,

        /// <summary>
        /// Describes a dimension that contains product information. The lowest level represents individual products. 
        /// </summary>
        Products = 8,

        /// <summary>
        /// Describes a dimension that contains different business scenarios. 
        /// </summary>
        Scenario = 9,

        /// <summary>
        /// Describes a dimension that contains only calculated members. This type of dimension is usually used for data visualization techniques. 
        /// </summary>
        Utility = 10,

        /// <summary>
        /// Describes a dimension that contains currency information. 
        /// </summary>
        Currency = 11,

        /// <summary>
        /// Describes a dimension that contains different types of rates (for example, buy, sell, or discounted).  
        /// </summary>
        Rates = 12,

        /// <summary>
        /// Describes a dimension that contains information about a distribution channel.  
        /// </summary>
        Channel = 13,

        /// <summary>
        /// Describes a dimension that contains information about marketing and advertising promotions.
        /// </summary>
        Promotion = 14,

        /// <summary>
        /// Describes a dimension that represents the reporting structure of an organization. 
        /// </summary>
        Organization = 15,

        /// <summary>
        /// Describes a dimension that represents a material/component breakdown. The parent-child relationship implies a parent composed of its children. 
        /// </summary>
        BillOfMaterials = 16, 

        /// <summary>
        /// Describes a dimension that contains a geographic hierarchy.  
        /// </summary>
        Geography = 17
    }

    /// <summary>
    /// Represents type of the level
    /// </summary>
    public enum LevelType
    {
        /// <summary>
        /// Indicates that a level exists within an account dimension. 
        /// </summary>
        Account = 0x1014,

        /// <summary>
        /// Indicates the top (All) level of a dimension (the one that precalculates all the members of all lower levels).
        /// </summary>
        All = 1,

        /// <summary>
        /// Indicates that a level is part of a bill of materials dimension.
        /// </summary>
        BillOfMaterialsResource = 0x1012,

        /// <summary>
        /// Indicates that a level is part of a bill of materials dimension.
        /// </summary>
        Calculated = 2,

        /// <summary>
        /// Indicates that a level exists within a distribution channel dimension.
        /// </summary>
        Channel = 0x1061,

        /// <summary>
        /// Indicates that a level contains information about a company. 
        /// </summary>
        Company = 0x1042,

        /// <summary>
        /// Indicates that a level contains information about the resulting currency after a foreign exchange conversion. 
        /// </summary>
        CurrencyDestination = 0x1052,

        /// <summary>
        /// Indicates that a level contains information about the starting currency before a foreign exchange conversion. 
        /// </summary>
        CurrencySource = 0x1051,

        /// <summary>
        /// Indicates that a level contains information about an individual customer. 
        /// </summary>
        Customer = 0x1021,

        /// <summary>
        /// Indicates that a level contains information about a customer group. 
        /// </summary>
        CustomerGroup = 0x1022,

        /// <summary>
        /// Indicates that a level contains information about an entire household.
        /// </summary>
        CustomerHousehold = 0x1023,

        /// <summary>
        /// Indicates that a level refers to a city name.
        /// </summary>
        GeoCity = 0x2006,

        /// <summary>
        /// Indicates that a level refers to a continent name.
        /// </summary>
        GeoContinent = 0x2001,

        /// <summary>
        /// Indicates that a level refers to a country or region name.
        /// </summary>
        GeoCountry = 0x2003,

        /// <summary>
        /// Indicates that a level refers to a county name.
        /// </summary>
        GeoCounty = 0x2005,

        /// <summary>
        /// Indicates that a level refers to a location type that does not fit into the other geographic categories.
        /// </summary>
        GeoPoint = 0x2008,

        /// <summary>
        /// Indicates that a level refers to a postal code.
        /// </summary>
        GeoPostalCode = 0x2007,

        /// <summary>
        /// Indicates that a level refers to a custom-defined region.
        /// </summary>
        GeoRegion = 0x2002,

        /// <summary>
        /// Indicates that a level refers to a state or province name. 
        /// </summary>
        GeoStateOrProvince = 0x2004,

        /// <summary>
        /// Indicates that a level refers to the name of a unit within a larger organization. 
        /// </summary>
        OrgUnit = 0x1011,

        /// <summary>
        /// Indicates that a level refers to an individual within a larger organization.
        /// </summary>
        Person = 0x1041,

        /// <summary>
        /// Indicates that a level refers to an individual product.
        /// </summary>
        Product = 0x1031,

        /// <summary>
        /// Indicates that a level refers to a product group.
        /// </summary>
        ProductGroup = 0x1032,

        /// <summary>
        /// Indicates that a level refers to a promotion.
        /// </summary>
        Promotion = 0x1071,

        /// <summary>
        /// Indicates that a level refers to a quantitative member within a quantitative dimension. 
        /// </summary>
        Quantitative = 0x1013,

        /// <summary>
        /// Indicates that the level is not related to time.
        /// </summary>
        Regular = 0,

        /// <summary>
        /// Indicates that a level refers to a sales representative. 
        /// </summary>
        Representative = 0x1062,

        /// <summary>
        /// Reserved for future use.
        /// </summary>
        ReservedForFutureUse = 8,

        /// <summary>
        /// Indicates that a level refers to a scenario. 
        /// </summary>
        Scenario = 0x1015,

        /// <summary>
        /// Indicates that the level is related to time.
        /// </summary>
        Time = 4,

        /// <summary>
        /// Indicates that a level refers to days. It must be used in a dimension whose type is Time.
        /// </summary>
        TimeDays = 0x204,

        /// <summary>
        /// Indicates that a level refers to half-years. It must be used in a dimension whose type is Time.
        /// </summary>
        TimeHalfYears = 0x24,

        /// <summary>
        /// Indicates that a level refers to hours. It must be used in a dimension whose type is Time. 
        /// </summary>
        TimeHours = 0x304,

        /// <summary>
        /// Indicates that a level refers to minutes. It must be used in a dimension whose type is Time.
        /// </summary>
        TimeMinutes = 0x404,

        /// <summary>
        /// Indicates that a level refers to months. It must be used in a dimension whose type is Time.
        /// </summary>
        TimeMonths = 0x84,

        /// <summary>
        /// Indicates that a level refers to (calendar) quarters. It must be used in a dimension whose type is Time.
        /// </summary>
        TimeQuarters = 0x44,

        /// <summary>
        /// Indicates that a level refers to seconds. It must be used in a dimension whose type is Time.
        /// </summary>
        TimeSeconds = 0x804,

        /// <summary>
        /// Indicates that a level refers to an indeterminate or nonstandard measurement of time. It must be used in a dimension whose type is Time.
        /// </summary>
        TimeUndefined = 0x1004,

        /// <summary>
        /// Indicates that a level refers to an indeterminate or nonstandard measurement of time. It must be used in a dimension whose type is Time.
        /// </summary>
        TimeWeeks = 260,

        /// <summary>
        /// Indicates that a level refers to years. It must be used in a dimension whose type is Time. 
        /// </summary>
        TimeYears = 20,

        /// <summary>
        /// Indicates that a level exists in a utility dimension. 
        /// </summary>
        Utility = 0x1016
    }
}
