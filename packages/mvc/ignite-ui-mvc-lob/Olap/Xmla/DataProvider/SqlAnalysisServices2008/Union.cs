using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents an union between objects of <see cref="ISetType" />
    /// </summary>
    public class Union : ISetType
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="Union"/> class.
        /// </summary>
        /// <param name="setTypes">Collection of sets defined in the Union.</param>
        public Union(IEnumerable<ISetType> setTypes)
        {
            this.SetTypes = setTypes;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the collection of sets defined in the Union .
        /// </summary>
        /// <value>Collection of sets defined in the Union.</value>
        public IEnumerable<ISetType> SetTypes { get; private set; }

        #endregion // Properties
    }
}
