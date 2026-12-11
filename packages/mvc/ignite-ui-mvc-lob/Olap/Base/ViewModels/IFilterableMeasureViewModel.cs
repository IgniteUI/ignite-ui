using Infragistics.Olap.Data;
using System.Collections.ObjectModel;
using System.Collections.Generic;

namespace Infragistics.Olap
{
    /// <summary>
    /// Interface for filterable measure view models.
    /// </summary>
    public interface IFilterableMeasureViewModel
    {
        #region Properties

        /// <summary>
        /// Gets the data source associated with the measure that this <see cref="IFilterableMeasureViewModel"/> is filtering.
        /// </summary>
        IOlapViewModel OlapViewModel { get; }

        /// <summary>
        /// Indicates whether the curent OlapViewModel has filterable hierarchies.
        /// </summary>
        bool HasHierarchies { get; }

        /// <summary>
        /// Indicates whether the curent OlapViewModel has filterable hierarchies without totals.
        /// </summary>
        bool HasHierarchiesWithoutTotals { get; }

        /// <summary>
        /// Contains the hierarchies without totals in the curent OlapViewModel.
        /// </summary>
        IEnumerable<IHierarchy> HierarchiesWithoutTotals { get; }

        /// <summary>
        /// Gets the measure that this <see cref="IFilterableMeasureViewModel"/> is filtering.
        /// </summary>
        IMeasure Measure { get; }

        /// <summary>
        /// Gets or sets whether the condions should be applied with an AND or an OR clause.
        /// True for AND, false for OR.
        /// </summary>
        bool FilterByAll { get; set; }

        /// <summary>
        /// Indicates whether the <see cref="IFilterableMeasureViewModel"/> has conditions.
        /// </summary>
        bool HasConditions { get; }

        /// <summary>
        /// Indicates whether the <see cref="IFilterableMeasureViewModel"/> has two or more conditions.
        /// </summary>
        bool HasTwoOrMoreConditions { get; }

        /// <summary>
        /// Gets a collection of view models for the measure filter conditions.
        /// </summary>
        ObservableCollection<IValueConditionViewModel> ValueConditionViewModels { get; }

        /// <summary>
        /// Gets the last item of the <see cref="IFilterableMeasureViewModel.ValueConditionViewModels"/> collection.
        /// </summary>
        IValueConditionViewModel LastValueConditionViewModel { get; }

        /// <summary>
        /// Adds a new <see cref="IValueConditionViewModel"/> to the condition view models collection.
        /// </summary>
        void AddValueCondition();

        /// <summary>
        /// Removes a specific <see cref="IValueConditionViewModel"/> from the condition view models collection.
        /// </summary>
        /// <param name="condition"></param>
        void RemoveValueCondition(IValueConditionViewModel condition);

        /// <summary>
        /// Clears all items from the condition view models collection.
        /// </summary>
        void ClearValueConditions();

        #endregion // Properties

        #region Methods

        /// <summary>
        /// Apply the conditions accumulated in the view model to the data source.
        /// </summary>
        void ApplyConditions();

        /// <summary>
        /// Fiil the conditions in the view model with the filters in the data source.
        /// </summary>
        void FillConditions();

        #endregion // Methods
    }
}
