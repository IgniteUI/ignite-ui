using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents simple member of multimentional cube.
    /// </summary>
    public class SortDescriptor
    {
        /// <summary>
        /// Gets or sets the direction in which <see cref="Tuple"/> is sorted.
        /// </summary>
        public SortDirection SortDirection { get; set; }

        /// <summary>
        /// Gets or sets the <see cref="ITuple"/> of <see cref="IResultAxis"/> that is sorted.
        /// </summary>
        public ITuple Tuple { get; set; }
    }

    /// <summary>
    /// Specifies the direction in which to sort values stored into <see cref="IResult.Cells"/>.
    /// </summary>
    public enum SortDirection
    {
        /// <summary>
        /// Sort from smallest to largest.
        /// </summary>
        ASC,

        /// <summary>
        /// Sort from largest to smallest.
        /// </summary>
        DESC,

        /// <summary>
        /// Sort from smallest to largest.
        /// </summary>
        BASC,

        /// <summary>
        /// Sort from largest to smallest.
        /// </summary>
        BDESC,

        /// <summary>
        /// Restore original order
        /// </summary>
        None
    }
}
