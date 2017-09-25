using System;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Class used for saving the name of the database
    /// </summary>
    internal class StringDatabase : Infragistics.Olap.Data.Xmla.IDatabase
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="StringDatabase"/> class. 
        /// </summary>
        /// <param name="name">
        /// The name of the database.
        /// </param>
        public StringDatabase(string name)
        {
            this.Name = name;
        }

        #endregion // Constructor

        #region Implementation of IOlapElement

        /// <summary>
        /// Gets the name of the element.
        /// </summary>
        /// <value>The name of the element.</value>
        public string Name { get; private set; }

        /// <summary>
        /// Gets the unique name of the element.
        /// </summary>
        /// <value>The unique name of the element.</value>
        public string UniqueName
        {
            get { return this.Name; }
        }

        /// <summary>
        /// Gets the caption of the element.
        /// </summary>
        /// <value>The caption of the element.</value>
        public string Caption
        {
            get { throw new NotImplementedException(); }
        }

        #endregion

        #region Implementation of IDatabase

        /// <summary>
        /// Gets the description of the database.
        /// </summary>
        /// <value>The description.</value>
        public string Description
        {
            get { throw new NotImplementedException(); }
        }

        #endregion
    }
}
