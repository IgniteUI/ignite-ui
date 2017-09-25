namespace Infragistics.Olap.Data.Xmla
{
    /// <summary>
    /// Interface used for define common properties of Database
    /// </summary>
    public interface IDatabase : IOlapElement
    {
        /// <summary>
        /// Gets the description of the database.
        /// </summary>
        /// <value>The description.</value>
        string Description { get; }
    }
}
