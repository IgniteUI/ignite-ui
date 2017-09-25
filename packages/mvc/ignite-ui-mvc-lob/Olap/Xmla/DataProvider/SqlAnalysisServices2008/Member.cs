using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a single member in a parent <see cref="Members" /> or <see cref="Tuple" /> element.
    /// </summary>
    /// <remarks>
    /// The Member element contains the information needed to identify and display a member within a given hierarchy. For parent Members elements, the hierarchy is already specified by the Hierarchy attribute of the parent element. For parent Tuple elements, the hierarchy is specified using the Hierarchy attribute of the Member element.
    /// </remarks>
    public class Member
    {
        #region Constants

        /// <summary>
        /// The name of the element containing the unique name of the member
        /// </summary>
        public const string PropertyNameUniqueName = "UName";

        /// <summary>
        /// The name of the element containing the caption of the member
        /// </summary>
        public const string PropertyNameCaption = "Caption";

        /// <summary>
        /// The name of the element containing the unique level name of the member
        /// </summary>
        public const string PropertyNameLName = "LName";

        /// <summary>
        /// The name of the element containing the level ordinal positions of the member
        /// </summary>
        public const string PropertyNameLNumber = "LNum";

        /// <summary>
        /// The name of the element containing the display information of the member
        /// </summary>
        public const string PropertyNameDisplayInfo = "DisplayInfo";

        /// <summary>
        /// The name of the element containing the unique name of the parent of the member
        /// </summary>
        public const string PropertyNameParentUniqueName = "PARENT_UNIQUE_NAME";

        /// <summary>
        /// The name of the element containing the unique name of the parent of the member when Essbase is used as data provider.
        /// </summary>
        public const string PropertyNameAncestorNames = "ANCESTOR_NAMES";
        
        /// <summary>
        /// The name of the element containing the calculated number of children of the member
        /// </summary>
        public const string PropertyNameChildrenCardinality = "CHILDREN_CARDINALITY";

        /// <summary>
        /// The name of the tag for Member element
        /// </summary>
        public const string TagName = "Member";

        /// <summary>
        /// The name of the "hierarchy" attribute
        /// </summary>
        public const string HierarchyAttributeName = "Hierarchy";

        #endregion // Constants

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Member"/> class.
        /// </summary>
        /// <param name="hierarchy">The unique name of the hierarchy to which the member belongs.</param>
        /// <param name="properties">The properties of the member.</param>
        public Member(string hierarchy, IEnumerable<XmlaProperty> properties)
        {
            this.Hierarchy = hierarchy;
            this.Properties = properties;
        }

        #endregion // Constructor

        #region Properties

        /// <summary>
        /// Gets the unique name of the hierarchy to which the member belongs.
        /// </summary>
        /// <value>The hierarchy.</value>
        public string Hierarchy { get; private set; }

        /// <summary>
        /// Gets the properties of the member.
        /// </summary>
        /// <value>Collection of properties.</value>
        public IEnumerable<XmlaProperty> Properties { get; private set; }

        #endregion // Properties
    }
}
