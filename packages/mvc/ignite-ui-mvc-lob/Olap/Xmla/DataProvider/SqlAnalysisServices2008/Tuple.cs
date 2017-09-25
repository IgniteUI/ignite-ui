using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains a collection of <see cref="Member" /> elements contained by the parent <see cref="Tuples" /> element.
    /// </summary>
    /// <remarks>
    /// When a client application sets the AxisFormat property to TupleFormat, an axis is represented as a set of tuples. Each Axis element contains a Tuples element representing the set of tuples on that axis. Each tuple is represented by using a Tuple element that contains Member elements from every hierarchy on the axis.
    /// </remarks>
    public class Tuple
    {
        #region Constants

        /// <summary>
        /// The name of the tag for Tuples element
        /// </summary>
        public const string TagName = "Tuple";

        #endregion // Constants

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="Tuple"/> class.
        /// </summary>
        /// <param name="members">The members that belongs to the tuple.</param>
        public Tuple(IEnumerable<Member> members)
        {
            this.Members = members;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the members.
        /// </summary>
        /// <value>The members that belongs to the tuple.</value>
        public IEnumerable<Member> Members { get; private set; }

        #endregion // Properties
    }
}
