using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains a set of <see cref="Tuple" /> objects for an <see cref="Axis" /> element 
    /// </summary>
    /// <remarks>
    /// When a client application sets the AxisFormat property to TupleFormat, an axis is represented as a set of tuples. Each Axis element contains a Tuples element representing the set of tuples on that axis. Each tuple is represented by using a Tuple element that contains Member elements from every hierarchy on the axis.
    /// </remarks>
    public class Tuples : ISetType
    {
        #region Constants

        /// <summary>
        /// The name of the tag for Tuples element
        /// </summary>
        public const string TagName = "Tuples";

        #endregion // Constants

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="Tuples"/> class.
        /// </summary>
        /// <param name="tuples">The children of the current element.</param>
        public Tuples(IEnumerable<Tuple> tuples)
        {
            this.Children = tuples;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the tuples that belongs to current element.
        /// </summary>
        /// <value>The children of the current element.</value>
        public IEnumerable<Tuple> Children { get; private set; }

        #endregion // Properties
    }
}
