using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains a collection of Member elements contained by the parent CrossProduct element.
    /// </summary>
    public class Members : ISetType
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="Members"/> class.
        /// </summary>
        /// <param name="members">The children of the current element.</param>
        public Members(IEnumerable<Member> members)
        {
            this.Children = members;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets or sets the members that belongs to current element.
        /// </summary>
        /// <value>The children of the current element.</value>
        public IEnumerable<Member> Children { get; private set; }

        #endregion // Properties
    }
}
