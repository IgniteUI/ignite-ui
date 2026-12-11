using System;
using System.Collections.ObjectModel;
using System.ComponentModel;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// View model responsible for filter functionality.
    /// Provide a wrapper for the Hierarchy to be used in the View.
    /// </summary>
    public interface IFilterViewModel : IAreaItemViewModel, ISupportTransactions, INotifyPropertyChanged
    {
        #region Events

		/// <summary>
		/// Fired when asynchronous loading of filter members is completed.
		/// </summary>
        event EventHandler<AsyncCompletedEventArgs> LoadFilterMembersCompleted;

        /// <summary>
        /// Occurs when any of <see cref="IFilterMember"/> childern changes its selection.
        /// </summary>
        event EventHandler<EventArgs> SelectionChanged;

        #endregion // Events

        #region Properties

        /// <summary>
        /// Gets the filter members. The collection contains all the members in the root level
        /// </summary>
        /// <value>The filter members.</value>
        ReadOnlyObservableCollection<IFilterMember> FilterMembers { get; }

        /// <summary>
        /// Gets the model provider which is responsible for providing the data.
        /// </summary>
        /// <value>The model provider.</value>
        IDataProvider DataProvider { get; }

        /// <summary>
        /// Gets the hierarchy which will be used for filling the filter members.
        /// </summary>
        /// <value>The hierarchy.</value>
        IHierarchy Hierarchy { get; }

        /// <summary>
        /// Gets or sets a value indicating whether parent is in front of children.
        /// </summary>
        /// <value><c>true</c> if parent is in front of children; otherwise, <c>false</c>.</value>
        /// <remarks>
        /// If ParentInFront is true, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If ParentInFront is false, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// </remarks>
        bool ParentInFront { get; set; }

        /// <summary>
        /// Gets a value indicating whether the loading of <see cref="FilterMembers"/> is in progress.
        /// </summary>
        bool IsLoadingMembers { get; }

        /// <summary>
        /// Gets a value indicating whether this instance has pending changes.
        /// </summary>
        bool IsDirty { get; }

        /// <summary>
        /// Gets the olap view model which this instance is related to.
        /// </summary>
        /// <value>The view model.</value>
        IOlapViewModel ViewModel { get; }        

        /// <summary>
        /// Gets or sets a value indicating whether all <see cref="IFilterMember"/> instances 
        /// of <see cref="FilterMembers"/> collection are selected.
        /// </summary>
        bool? IsAllSelected { get; set; }

        /// <summary>
        /// Gets the view model for the advanced filtering.
        /// </summary>
        IAdvancedFilterViewModel AdvancedFilterViewModel { get; }

        #endregion // Properties

        #region Methods

        /// <summary>
        /// Loads the filter members asynchronously.
        /// </summary>
        void LoadFilterMembersAsync();

        /// <summary>
        /// Connects this <see cref="IFilterViewModel"/> with particular <see cref="IDataProvider"/>.
        /// </summary>
        void AttachToProvider();

        /// <summary>
        /// Disconnects this <see cref="IFilterViewModel"/> from particular <see cref="IDataProvider"/>.
        /// </summary>
        void DetachFromProvider();

        /// <summary>
        /// Check only the filter members that contain a specific search string.
        /// </summary>
        /// <param name="search">The search string.</param>
        void SelectMatchingFilterMembers(string search);

        /// <summary>
        /// Gets the filter member related to given <see cref="IMember"/>.
        /// </summary>
        /// <param name="member">The member.</param>
        /// <returns>The instance of <see cref="IFilterMember"/> associated to the <paramref name="member"/></returns>
		IFilterMember GetFilterMember(IMember member);

        /// <summary>
        /// Gets the filter member related to given <see cref="IMember"/>.
        /// </summary>
        /// <param name="memberUniqueId">The member unique id.</param>
        /// <returns>The instance of <see cref="IFilterMember"/> associated to the <paramref name="memberUniqueId"/></returns>
        IFilterMember GetFilterMember(int memberUniqueId);

        #endregion // Methods
    }
}
