using System;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provides an interface for non constant in time data providers.
    /// </summary>
    public interface IChangeableDataProvider
    {
        /// <summary>
        /// Occurs when the original data source of <see cref="IDataProvider"/> changes.
        /// </summary>
        event EventHandler<DataProviderSourceChangedEventArgs> DataProviderSourceChanged;

        /// <summary>
        /// Gets or sets the timeout in milliseconds before all pending changes are applied.
        /// </summary>
        int UpdateTimeout { get; set; }

        /// <summary>
        /// Gets a value indicating whether this provider has pending changes.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance has changes; otherwise, <c>false</c>.
        /// </value>
        bool HasChanges { get; }

        /// <summary>
        /// Gets or sets a value indicating whether the pending changes are processed automatically.
        /// </summary>
        /// <value>
        ///   <c>true</c> if the pending changes are processed automatically; otherwise, <c>false</c>.
        /// </value>
        bool AutoUpdate { get; set; }

        /// <summary>
        /// Updates the data provider's cache with the pending changes.
        /// </summary>
        void Update();
    }
}
