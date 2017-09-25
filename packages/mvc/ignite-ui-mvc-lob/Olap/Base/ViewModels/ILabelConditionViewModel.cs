using Infragistics.Olap.Data;
using System.Collections.Generic;
using System.Collections.ObjectModel;

namespace Infragistics.Olap
{
    /// <summary>
    /// An interface of the view model for the value conditions in the "Label Filter" dialog.
    /// </summary>
    public interface ILabelConditionViewModel
    {
        /// <summary>
        /// The viewmodel's expression.
        /// </summary>
        IFilterExpression Expression { get; }

        /// <summary>
        /// The <see cref="IFilterViewModel"/> for this label.
        /// </summary>
        IFilterViewModel FilterViewModel { get; }

        /// <summary>
        /// A collection with the levels for this hierarchy.
        /// </summary>
        IEnumerable<ILevel> Levels { get; }

        /// <summary>
        /// The selected level.
        /// </summary>
        ILevel SelectedLevel { get; set; }

        /// <summary>
        /// A collection with the conditions available for this view model.
        /// </summary>
        IEnumerable<LabelFilterConditionWrapper> LabelFilterConditions { get; }

        /// <summary>
        /// The selected condition.
        /// </summary>
        LabelFilterConditionWrapper SelectedLabelFilterCondition { get; set; }

        /// <summary>
        /// The value for the condition.
        /// </summary>
        string Value { get; set; }

        /// <summary>
        /// Indicates whether the current condition is complete - all fields are filled.
        /// </summary>
        bool IsComplete { get; }

        /// <summary>
        /// Update the filter expression for this view model.
        /// </summary>
        void UpdateExpression();

        /// <summary>
        /// Method invoked when the view model is removed from the parent collection.
        /// </summary>
        void Destroy();
    }
}
