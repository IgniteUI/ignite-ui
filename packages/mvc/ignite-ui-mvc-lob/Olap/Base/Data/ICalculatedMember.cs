namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Base interface for calculated OLAP elements.
    /// </summary>
    public interface ICalculatedOlapElement : IOlapElement, ISupportTransactions
    {
        /// <summary>
        /// Gets or sets the MDX expression which this element evaluates.
        /// </summary>
        string Expression { get; set; }

        /// <summary>
        /// Gets or sets a Microsoft Office style format string used by client application.
        /// </summary>
        string FormatString { get; set; }

        /// <summary>
        /// Gets or sets the order in which calculated member is evaluated if there is an intersection between multiple calcualted mambers.
        /// </summary>
        /// <value>The solve order.</value>
        int SolveOrder { get; set; }

        /// <summary>
        /// Gets a value indicating whether the value of <see cref="Expression"/> property can be modified.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if <see cref="Expression"/> is read only; otherwise, <c>false</c>.
        /// </value>
        bool IsReadOnly { get; }
    }
}
