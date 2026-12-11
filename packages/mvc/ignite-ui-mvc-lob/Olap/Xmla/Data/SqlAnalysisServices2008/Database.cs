namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Class used for define common properties of Database
    /// </summary>
    public class Database : IDatabase
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="Database"/> class.
        /// </summary>
        /// <param name="name">The name of the database.</param>
        /// <param name="uniqueName">Unique name of the databas.</param>
        /// <param name="caption">The caption of the database.</param>
        /// <param name="description">The description of the database.</param>
        public Database(string name, string uniqueName, string caption, string description)
        {
            this.Name = name;
            this.UniqueName = uniqueName;
            this.Caption = caption;
            this.Description = description;
        }

        /// <summary>
        /// Gets the name of the database.
        /// </summary>
        /// <value>The name of the database.</value>
        public string Name { get; private set; }

        /// <summary>
        /// Gets the unique name of the database.
        /// </summary>
        /// <value>The unique name of the database.</value>
        public string UniqueName { get; private set; }

        /// <summary>
        /// Gets the caption of the database.
        /// </summary>
        /// <value>The caption of the database.</value>
        public string Caption { get; private set; }

        /// <summary>
        /// Gets the description of the database.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; private set; }
    }
}
