using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents the schema for the olap data. 
    /// </summary>
    public class OlapSchema : Base.OlapSchema
    {
        #region Members

        private readonly List<IDatabase> _databases = new List<IDatabase>();

        #endregion // Members

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="OlapSchema"/> class.
        /// </summary>
        public OlapSchema()
        {
            this.Database = new OlapElementCollection<IDatabase>(this._databases);
        }

        #endregion // Constructor

        #region Properties

        /// <summary>
        /// Gets a ReadOnlyCollection with the enumeration of databases included in the schema.
        /// </summary>
        /// <value>The cubes.</value>
        public OlapElementCollection<IDatabase> Database { get; private set; }

        #region Internal

        internal List<IDatabase> DatabasesCollection
        {
            get { return this._databases; }
        }

        #endregion // Internal

        #endregion Properties
    }
}
