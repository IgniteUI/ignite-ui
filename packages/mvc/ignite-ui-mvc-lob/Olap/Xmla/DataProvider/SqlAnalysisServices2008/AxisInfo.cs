using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents the metadata of a single axis contained by the parent <see cref="AxesInfo"/> element.
    /// </summary>
    /// <remarks>
    /// An AxisInfo element contains a collection of HierarchyInfo elements that, combined with the value of the name attribute, represents the definition of a single axis returned in the multidimensional dataset.
    /// </remarks>
    public class AxisInfo
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="AxisInfo"/> class.
        /// </summary>
        /// <param name="name">The name of the AxisInfo.</param>
        /// <param name="hierarchies">Collection of hierarchies that belongs to the AxisInfo.</param>
        public AxisInfo(string name, IEnumerable<HierarchyInfo> hierarchies)
        {
            this.Hierarchies = hierarchies;
            this.Name = name;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the hierarchies that belongs to the AxisInfo.
        /// </summary>
        /// <value>The hierarchies that belongs to the AxisInfo.</value>
        public IEnumerable<HierarchyInfo> Hierarchies { get; private set; }

        /// <summary>
        /// Gets the name of the AxisInfo.
        /// </summary>
        /// <value>The name of the AxisInfo.</value>
        public string Name { get; private set; }

        #endregion // Properties
    }
}
