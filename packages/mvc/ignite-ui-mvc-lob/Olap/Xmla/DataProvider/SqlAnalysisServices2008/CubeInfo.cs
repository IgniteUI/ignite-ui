using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains the cube metadata contained by the parent <see cref="OlapInfo" /> element.
    /// </summary>
    /// <remarks>
    /// The CubeInfo element contains one Cube element for each cube referenced in the multidimensional dataset 
    /// <br />
    /// Microsoft SQL Server Analysis Services returns only a single Cube element in this collection because Analysis Services does not support statements that reference multiple cubes in the FROM clause of the Multidimensional Expressions (MDX) language.
    /// </remarks>
    public class CubeInfo
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="CubeInfo"/> class.
        /// </summary>
        /// <param name="cubes">The cubes.</param>
        public CubeInfo(IEnumerable<Cube> cubes)
        {
            this.Cubes = cubes;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the collection of cubes.
        /// </summary>
        /// <value>Collection of cubes.</value>
        public IEnumerable<Cube> Cubes { get; private set; }

        #endregion // Properties
    }
}
