namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents the data that is generated from the provider. 
    /// It can be used for binding to the olap data viewer.
    /// </summary>
    public interface IResult
    {
        /// <summary>
        /// Gets the information for the row axis.
        /// </summary>
        /// <value>The row axis.</value>
        IResultAxis RowAxis { get; }

        /// <summary>
        /// Gets the information for the column axis.
        /// </summary>
        /// <value>The column axis.</value>
        IResultAxis ColumnAxis { get; }

        /// <summary>
        /// Gets the double size array representing the raw data.
        /// Row and column indexes are based on the row and column axes Tuples collections.
        /// </summary>
        /// <value>The cells.</value>
        ICell[,] Cells { get; }
    }
}
