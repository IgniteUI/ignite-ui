using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains a cross-product between ordered sets of members from each hierarchy for an <see cref="Axis" /> element
    /// </summary>
    /// <remarks>
    /// When a client application sets the AxisFormat property to ClusterFormat, the members on each axis are divided into clusters in which each cluster represents a cross-product between ordered sets of members from each hierarchy. Each cluster is represented by a CrossProduct element. Every CrossProduct element contains a Members element for each hierarchy on the axis. A CrossProduct element can contain members from a single hierarchy.
    /// </remarks>
    public class CrossProduct : ISetType
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="CrossProduct"/> class.
        /// </summary>
        /// <param name="setTypes">Collection of set types.</param>
        public CrossProduct(IEnumerable<ISetType> setTypes)
        {
            this.SetTypes = setTypes;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the collection of set type which will be cross joined.
        /// </summary>
        /// <value>Set of members.</value>
        public IEnumerable<ISetType> SetTypes { get; private set; }

        #endregion // Properties
    }
}
