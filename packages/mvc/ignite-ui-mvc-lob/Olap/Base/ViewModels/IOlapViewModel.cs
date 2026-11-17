using System;
using System.ComponentModel;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents the controller that contains the data extracted from OLAP analysis server.
    /// </summary>
    public interface IOlapViewModel : INotifyPropertyChanged
    {
        #region Events

        /// <summary>
        /// Occurs when asynchronous call for loading schema is completed.
        /// </summary>
        event EventHandler<LoadSchemaCompletedEventArgs> LoadSchemaCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading cubes is completed.
        /// </summary>
        event EventHandler<LoadCubesCompletedEventArgs> LoadCubesCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading measures is completed.
        /// </summary>
        event EventHandler<AsyncCompletedEventArgs> LoadMeasuresCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading dimensions is completed.
        /// </summary>
        event EventHandler<AsyncCompletedEventArgs> LoadDimensionsCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading members is completed.
        /// </summary>
        event EventHandler<AsyncCompletedEventArgs> LoadMembersCompleted;

        /// <summary>
        /// Occurs when the Result is changed.
        /// </summary>
        event EventHandler<ResultChangedEventArgs> ResultChanged;

        /// <summary>
        /// Occurs when initialization of metadata is finished.
        /// </summary>
        event EventHandler<EventArgs> Initialized;

        #endregion // Events

        #region Properties
        
        /// <summary>
        /// Gets collection of available <see cref="ICube"/> items.
        /// </summary>
        OlapElementCollection<ICube> Cubes { get; }

        /// <summary>
        /// Gets or sets the currently selected <see cref="ICube"/> object that contains the particular data slices.
        /// </summary>
        ICube Cube { get; set; }

        /// <summary>
        /// Gets or sets collection of <see cref="IFilterViewModel"/> items that represents the columns of model.
        /// </summary>
        AreaItemsCollection Columns { get; set; }

        /// <summary>
        /// Gets or sets collection of <see cref="IAreaItemViewModel"/> items that represents the rows of model.
        /// </summary>
        AreaItemsCollection Rows { get; set; }

        ///// <summary>
        ///// Gets or sets collection of <see cref="IAreaItemViewModel"/> items that represents the rows groups of model.
        ///// </summary>
        //AreaItemsCollection RowsGroups { get; set; }

        /// <summary>
        /// Gets or sets collection of <see cref="IAreaItemViewModel"/> items that represents the selected measures of model.
        /// </summary>
        AreaItemsCollection Measures { get; set; }

        /// <summary>
        /// Gets or sets collection of <see cref="IAreaItemViewModel"/> items that represents the selected filters of model.
        /// </summary>
        AreaItemsCollection Filters { get; set; }

        /// <summary>
        /// Gets the model of special type of <see cref="IAreaItemViewModel"/> that is resposible for displaying
        /// of multiple measure items.
        /// </summary>
        IMeasureListViewModel MeasureListViewModel { get; }

        /// <summary>
        /// Gets the <see cref="IResult"/> object created by OLAP analysis server.
        /// </summary>
        IResult Result { get; }

        /// <summary>
        /// Gets or sets a value indicating whether parent for columns is in front of children.
        /// </summary>
        /// <value><c>true</c> if parent is in front of children; otherwise, <c>false</c>.</value>
        /// <remarks>
        /// If <see cref="ParentInFrontForColumns"/> is true, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If <see cref="ParentInFrontForColumns"/> is false, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// The default value is true.
        /// </remarks>
        bool ParentInFrontForColumns { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether parent for rows is in front of children.
        /// </summary>
        /// <value><c>true</c> if parent is in front of children; otherwise, <c>false</c>.</value>
        /// <remarks>
        /// If <see cref="ParentInFrontForRows"/> is true, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If <see cref="ParentInFrontForRows"/> is false, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// The default value is true.
        /// </remarks>
        bool ParentInFrontForRows { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether data is loaded on demand.
        /// </summary>
        bool DeferredLayoutUpdate { get; set; }

        /// <summary>
        /// Gets a value indicating whether this <see cref="IOlapViewModel"/> is processing.
        /// </summary>
        /// <value><c>true</c> if processing; otherwise, <c>false</c>.</value>
        bool Processing { get;  }

        /// <summary>
        /// Gets a value indicating whether this <see cref="IOlapViewModel"/> is busy with data gathering or result processing.
        /// </summary>
        /// <value><c>true</c> if is busy; otherwise, <c>false</c>.</value>
        bool IsBusy { get; }

        /// <summary>
        /// Gets or sets where measures will be placed when more than one measure is applied.
        /// </summary>
        MeasureListLocation MeasureListLocation
        {
            get; set;
        }

        /// <summary>
        /// Gets or sets the initial position of measures area item when more than one measure is applied.
        /// </summary>
        /// <value></value>
        int MeasureListIndex
        {
            get; set;
        }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is switching the location of an item from one area to another.
        /// </summary>
        bool IsSwitchingAreaItemLocation
        {
            get; set;
        }
        
        #endregion // Properties

        #region Methods

        /// <summary>
        /// Loads the schema asynchronous. 
        /// </summary>
        void LoadSchemaAsync();

        /// <summary>
        /// Fills the members into level.
        /// </summary>
        /// <param name="level">The level.</param>
        void FillMembers(ILevel level);

        /// <summary>
        /// Load the members as children of member parameter.
        /// </summary>
        /// <param name="member">The parent member.</param>
        void FillMembers(IMember member);

        /// <summary>
        /// Switch from collapse to expanded or back for passed axis member.
        /// </summary>
        /// <param name="axisMember">The axis member.</param>
        /// <returns>Information about the new result build or <b>null</b> if the new build of the result not necessary.</returns>
        SwitchAxisMemberResult SwitchAxisMember(IMember axisMember);

        /// <summary>
        /// Refreshes the data for the ViewModel
        /// </summary>
        void RefreshGrid();

        /// <summary>
        /// Swap the items of <see cref="Columns"/> and <see cref="Rows"/> collections and pivot the cells.
        /// </summary>
        void PivotGrid();

        /// <summary>
        /// Request the cancelation of the current background task.
        /// </summary>
        void CancelExecutionAsync();

        /// <summary>
        /// Creates view model for the specified hierarchy
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <returns>Instance of IFilterViewModel which wraps the hierarchy</returns>
        IFilterViewModel CreateFilterViewModel(IHierarchy hierarchy);

        /// <summary>
        /// Creates view model for the specified measure.
        /// </summary>
        /// <param name="measure">The measure.</param>
        /// <returns>Instance of IMeasureViewModel which wraps the measure</returns>
        IMeasureViewModel CreateMeasureViewModel(IMeasure measure);

        /// <summary>
        /// Changes the <see cref="IAggregator"/> for given <see cref="IMeasureViewModel.Measure"/>.
        /// </summary>
        /// <param name="measureViewModel">The measure view model instance.</param>
        /// <param name="aggregator">New aggregator type.</param>
        /// <returns><b>true</b> when <see cref="IMeasureViewModel.Measure"/> supports different aggregators for the <see cref="IMeasureViewModel"/>, otherwaise <b>false</b>.</returns>
        bool SetMeasureAggregator(IMeasureViewModel measureViewModel, IAggregator aggregator);

        #endregion // Methods
    }
}