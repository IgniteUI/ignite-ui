using System.Collections.Generic;
using System.ComponentModel;

namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Provides a base interface for the 
    /// </summary>
    public interface IFilterSource : INotifyPropertyChanged
    {
        /// <summary>
        /// Gets the view model instance which this instance is related to.
        /// </summary>
        IOlapViewModel ViewModel
        {
            get;
        }

        /// <summary>
        /// Gets the member instance which this instance is related to.
        /// </summary>
        IMember Member
        {
            get;
        }

        /// <summary>
        /// Gets or sets the selection state of this instance.
        /// </summary>
        bool? IsSelected
        {
            get; set;
        }

        /// <summary>
        /// Gets a value indicating whether this instance is source of change that may affect other filter source instances.
        /// </summary>
        bool IsChangeSource
        {
            get;
        }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is excluded by the changes provoked by another <see cref="IFilterSource"/>.
        /// </summary>
        bool IsReferenceExcluded
        {
            get; set;
        }

        /// <summary>
        /// Gets the collection of all filter source listeners currently attached to this instance.
        /// </summary>
        /// <value>The filter source listeners.</value>
        IList<object> FilterSourceListeners { get; }

        /// <summary>
        /// Adds the filter source listener.
        /// </summary>
        /// <param name="listener">The filter source listener object.</param>
        void AddFilterSourceListener(object listener);

        /// <summary>
        /// Removes the filter source listener.
        /// </summary>
        /// <param name="listener">The filter source listener object.</param>
        void RemoveFilterSourceListener(object listener);
    }
}