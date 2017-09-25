using System;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains information about a cube for the parent <see cref="CubeInfo"/>  element.
    /// </summary>
    public class Cube
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="Cube"/> class.
        /// </summary>
        /// <param name="cubeName">Name of the cube.</param>
        /// <param name="lastDataUpdate">Date and time that the data of the cube was last updated.</param>
        /// <param name="lastSchemaUpdate">Date and time that the metadata of the cube was last updated.</param>
        public Cube(string cubeName, DateTime lastDataUpdate, DateTime lastSchemaUpdate)
        {
            this.CubeName = cubeName;
            this.LastDataUpdate = lastDataUpdate;
            this.LastSchemaUpdate = lastSchemaUpdate;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets or sets the name of the cube.
        /// </summary>
        /// <value>The name of the cube.</value>
        public string CubeName { get; private set; }

        /// <summary>
        /// Gets or sets the date and time that the data of the cube was last updated.
        /// </summary>
        /// <value>The date and time that the data of the cube was last updated.</value>
        public DateTime LastDataUpdate { get; private set; }

        /// <summary>
        /// Gets or sets the date and time that the metadata of the cube was last updated.
        /// </summary>
        /// <value>The date and time that the metadata of the cube was last updated.</value>
        public DateTime LastSchemaUpdate { get; private set; }

        #endregion // Properties
    }
}
