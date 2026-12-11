using System;
using System.Collections.ObjectModel;
using System.ComponentModel;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Interface for the advanced filter view model.
    /// </summary>
    public interface IAdvancedFilterViewModel : INotifyPropertyChanged
    {
        #region Properties

        /// <summary>
        /// Gets the data source associated with the filter item that this <see cref="IAdvancedFilterViewModel"/> is filtering.
        /// </summary>
        IOlapViewModel OlapViewModel { get; }

        /// <summary>
        /// Gets the <see cref="IFilterViewModel"/> associated with the filter item that this <see cref="IAdvancedFilterViewModel"/> is filtering.
        /// </summary>
        IFilterViewModel FilterViewModel { get; }

        /// <summary>
        /// Gets the hierarchy which will be filtered.
        /// </summary>
        IHierarchy Hierarchy { get; }

        /// <summary>
        /// Gets or sets whether the condions should be applied with an AND or an OR clause.
        /// True for AND, false for OR.
        /// </summary>
        bool FilterByAll { get; set; }

        /// <summary>
        /// Indicates whether the <see cref="IAdvancedFilterViewModel"/> has conditions.
        /// </summary>
        bool HasConditions { get; }

        /// <summary>
        /// Indicates whether the <see cref="IAdvancedFilterViewModel"/> has two or more conditions.
        /// </summary>
        bool HasTwoOrMoreConditions { get; }

        /// <summary>
        /// Gets a collection of view models for the filter conditions.
        /// </summary>
        ObservableCollection<ILabelConditionViewModel> LabelConditionViewModels { get; }

        /// <summary>
        /// Gets the last item of the <see cref="IAdvancedFilterViewModel.LabelConditionViewModels"/> collection.
        /// </summary>
        ILabelConditionViewModel LastLabelConditionViewModel { get; }

        /// <summary>
        /// Adds a new <see cref="ILabelConditionViewModel"/> to the condition view models collection.
        /// </summary>
        void AddLabelCondition();

        /// <summary>
        /// Removes a specific <see cref="ILabelConditionViewModel"/> from the condition view models collection.
        /// </summary>
        /// <param name="condition"></param>
        void RemoveLabelCondition(ILabelConditionViewModel condition);

        /// <summary>
        /// Clears all items from the condition view models collection.
        /// </summary>
        void ClearLabelConditions();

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
