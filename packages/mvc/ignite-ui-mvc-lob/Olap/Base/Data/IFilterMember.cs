using System;
using System.Collections.ObjectModel;
using System.ComponentModel;

namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents a wrapper for IMember to add a functionality for setting filter properties
    /// </summary>
    public interface IFilterMember : IOlapElement, ISupportTransactions, INotifyPropertyChanged
    {
        #region Events

        /// <summary>
        /// Occurs when <see cref="IsSelected"/> property changes.
        /// </summary>
        event EventHandler<EventArgs> SelectionChanged;

        /// <summary>
        /// Occurs when selection changes are commited.
        /// </summary>
        event EventHandler<EventArgs> SelectionChangeCommited;

        #endregion // Events

        #region Properties

        /// <summary>
        /// Gets the member for which we will set filter properties. 
        /// </summary>
        /// <value>The member.</value>
        IMember Member { get; }

        /// <summary>
        /// Gets the filter members. The collection contains all the child members of current member.
        /// </summary>
        /// <value>The filter members.</value>
        ReadOnlyObservableCollection<IFilterMember> FilterMembers { get; }

        /// <summary>
        /// Gets or sets a value indicating whether the child of this member should be visible.
        /// </summary>
        /// <value>
        ///     <c>true</c> if this member is expanded; otherwise, <c>false</c>.
        /// </value>
        bool IsExpanded { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether this member is selected.
        /// </summary>
        /// <value>
        ///     <c>true</c> if this member is selected; otherwise, <c>false</c>.
        /// </value>
        bool? IsSelected { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether the children of this member are loaded.
        /// </summary>
        /// <value><c>true</c> if the children of this member are loaded; otherwise, <c>false</c>.</value>
        bool IsLoaded { get; set; }
        
        /// <summary>
        /// Gets a value indicating whether this member has children.
        /// </summary>
        /// <value>
        ///     <c>true</c> if this instance has children; otherwise, <c>false</c>.
        /// </value>
        bool HasChildren { get; }

        /// <summary>
        /// Gets a value indicating whether this instance is the original initiator of the selection change.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is change source; otherwise, <c>false</c>.
        /// </value>
        bool IsChangeSource { get; }

        /// <summary>
        /// Gets the parent <see cref="IFilterMember"/> of this filter member.
        /// </summary>
        IFilterMember ParentMember { get; }

        /// <summary>
        /// Gets the <see cref="IFilterViewModel"/> that owns the filter members hierarchy.
        /// </summary>
        IFilterViewModel FilterViewModel { get; }

        /// <summary>
        /// Gets the underlaying filter source.
        /// </summary>
        IFilterSource FilterSource { get; }

        /// <summary>
        /// Gets a value indicating whether data source should skip loading of children members.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance should skip loading; otherwise, <c>false</c>.
        /// </value>
        bool DelayLoading { get; set; }
        #endregion // Properties

        #region Methods

        /// <summary>
        /// Adds filter members to FilterMembers collection
        /// </summary>
        /// <param name="filterMembers">The filter members to be added.</param>
        void AddFilterMembers(ObservableCollection<IFilterMember> filterMembers);

        /// <summary>
        /// Removes all children from FilterMembers collection.
        /// </summary>
        void ClearFilterMembers();

        #endregion // Methods
    }
}