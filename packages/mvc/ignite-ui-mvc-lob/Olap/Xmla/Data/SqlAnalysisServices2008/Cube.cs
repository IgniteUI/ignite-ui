using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// The Cube class represents an OLAP cube that holds a multi dimensional representation of a flat data set.
    /// A cube is analogous to a table in a relational database. Where a table in a relational database has two dimensions, a cube can have any number of dimensions. In its simplest form, the dimensions of a cube correspond to a field of the flat data set.
    /// </summary>
    public class Cube : Base.Cube
    {
        #region Members

        private readonly List<KeyPerformanceIndicator> _keyPerformanceIndicators = new List<KeyPerformanceIndicator>();

        #endregion // Members

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Cube"/> class.
        /// </summary>
        /// <param name="name">The name of the cube.</param>
        /// <param name="caption">The caption of the cube.</param>
        /// <param name="description">The description of the cube.</param>
        /// <param name="cubeType">Type of the cube.</param>
        /// <param name="catalogName">Name of the catalog.</param>
        /// <param name="lastProcessed">The date and time on which the <see cref="Cube"/> was last processed.</param>
        /// <param name="lastUpdated">The date and time on which the <see cref="Cube"/> was last updated.</param>
        public Cube(string name, string caption, string description, CubeType cubeType, string catalogName, DateTime lastProcessed, DateTime lastUpdated)
            : base(name, catalogName, caption, description)
        {
            this.CubeType = cubeType;
            this.LastProcessed = lastProcessed;
            this.LastUpdated = lastUpdated;
            this.KeyPerformanceIndicators = new ReadOnlyCollection<KeyPerformanceIndicator>(this._keyPerformanceIndicators);
        }

        #endregion

        #region Properties

        #region Public

        /// <summary>
        /// Gets the type of the cube.
        /// </summary>
        /// <value>The type of the cube.</value>
        public CubeType CubeType { get; private set; }

        /// <summary>
        /// Gets the key performance indicators.
        /// </summary>
        /// <value>The key performance indicators.</value>
        public ReadOnlyCollection<KeyPerformanceIndicator> KeyPerformanceIndicators { get; private set; }
        
        /// <summary>
        /// Gets the date and time on which the <see cref="Cube"/> was last processed.
        /// </summary>
        /// <value>The date and time on which the <see cref="Cube"/> was last processed.</value>
        public DateTime LastProcessed { get; private set; }

        /// <summary>
        /// Gets the date and time on which the <see cref="Cube"/> was last updated.
        /// </summary>
        /// <value>The date and time on which the <see cref="Cube"/> was last updated.</value>
        public DateTime LastUpdated { get; private set; }

        #endregion // Public

        #region Internal

        internal List<KeyPerformanceIndicator> KeyPerformanceIndicatorsCollection
        {
            get { return this._keyPerformanceIndicators; }
        }

        #endregion //Internal

        #endregion // Properties
    }
}
