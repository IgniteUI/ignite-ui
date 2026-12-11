namespace Infragistics.Olap
{
    /// <summary>
    /// Implementation of this interface are responsible for establish a connection to data provider
    /// </summary>
    public interface IOlapConnection
    {
        #region Properties

        /// <summary>
        /// Gets the connection settings that are needed for accessing the data source
        /// </summary>
        /// <value>The connection settings.</value>
        IConnectionSettings ConnectionSettings { get; }

        #endregion // Properties
    }
}