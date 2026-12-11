namespace Infragistics.Olap
{
    /// <summary>
    /// Base interface for objects which support transactional model.
    /// </summary>
    public interface ISupportTransactions
    {
        /// <summary>
        /// Gets a value indicating whether this instance has uncommited changes.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance has any uncommited changes; otherwise, <c>false</c>.
        /// </value>
        bool HasPendingChanges { get; }

        /// <summary>
        /// Called in order to rollback the pending changes.
        /// </summary>
        void RollbackChanges();

        /// <summary>
        /// Called in order to commit the pending changes.
        /// </summary>
        void CommitChanges();

    }
}
