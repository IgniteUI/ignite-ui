using System;

namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents the data that is generated from the provider. 
    /// It can be used for binding to the olap data viewer.
    /// </summary>
    public class Result : IResult
    {
        #region Members

        private static Result empty;

        #endregion // Members

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Result"/> class.
        /// </summary>
        /// <param name="rowAxis">The row axis.</param>
        /// <param name="columnAxis">The column axis.</param>
        /// <param name="cells">The raw data for cells.</param>
        public Result(IResultAxis rowAxis, IResultAxis columnAxis, ICell[,] cells)
        {
            this.RowAxis = rowAxis;
            this.ColumnAxis = columnAxis;
            this.Cells = cells;
        }

        #endregion

        #region Properties

        #region Empty
        /// <summary>
        /// Gets instance of empty <see cref="Result"/> object.
        /// </summary>
        public static Result Empty
        {
            get
            {
                if (empty == null)
                {
                    ICell[,] cells = new ICell[1, 1];
                    cells[0, 0] = Cell.Empty;
                    IResultAxis emptyAxis = ResultAxis.Empty;

                    empty = new Result(emptyAxis, emptyAxis, cells);
                }

                return empty;
            }
        }

        #endregion // Empty

        #region Implementation of IResult

        /// <summary>
        /// Gets the information for the row axis.
        /// </summary>
        /// <value>The row axis.</value>
        public IResultAxis RowAxis { get; private set; }

        /// <summary>
        /// Gets the information for the column axis.
        /// </summary>
        /// <value>The column axis.</value>
        public IResultAxis ColumnAxis { get; private set; }

        /// <summary>
        /// Gets the double size array representing the raw data.
        /// Row and column indexes are based on the row and column axes Tuples collections.
        /// </summary>
        /// <value>The cells.</value>
        public ICell[,] Cells { get; private set; }

        #endregion // Implementation of IResult

        #endregion // Properties
    }
}
