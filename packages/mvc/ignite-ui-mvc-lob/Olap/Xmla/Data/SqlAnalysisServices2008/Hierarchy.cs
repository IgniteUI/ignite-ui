namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a hierarchy within a dimension
    /// </summary>
    public class Hierarchy : Base.Hierarchy
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Hierarchy"/> class.
        /// </summary>
        /// <param name="name">The name of the hierarchy.</param>
        /// <param name="uniqueName">The unique name of the hierarchy.</param>
        /// <param name="caption">The caption of the hierarchy.</param>
        /// <param name="description">The description of the hierarchy.</param>
        /// <param name="defaultMember">The unique name of the default member for the Hierarchy.</param>
        /// <param name="allMember">The unique name of the "All" member for the Hierarchy.</param>
        /// <param name="parentDimension">The parent dimension.</param>
        /// <param name="groupName">The name of the folder where the hierarchy is placed.</param>
		/// <param name="hierarchyOrigin">The source of the hierarchy.</param>
        public Hierarchy(string name, string uniqueName, string caption, string description, string defaultMember, string allMember, IDimension parentDimension, string groupName, HierarchyOrigin hierarchyOrigin) : base(name, uniqueName, caption, description, defaultMember, allMember, parentDimension, groupName, hierarchyOrigin)
        {
        }

        #endregion
    }
}

