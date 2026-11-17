using Infragistics.Olap.Data;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Windows.Data;
using System.ComponentModel;

namespace Infragistics.Olap
{
    /// <summary>
    /// An interface for the view model of the value conditions in the "Measure Filter" dialog.
    /// </summary>
    public interface IValueConditionViewModel : INotifyPropertyChanged, IDataErrorInfo
    {
        /// <summary>
        /// The viewmodel's measure.
        /// </summary>
        IMeasure Measure { get; }

        /// <summary>
        /// The viewmodel's value expression.
        /// </summary>
        ValueConditionExpression ValueExpression { get; }

        /// <summary>
        /// The viewmodel's top value expression.
        /// </summary>
        TopValueConditionExpression TopValueExpression { get; }

        /// <summary>
        /// Gets the collection of hierarchies of the PivotGrid that can be filtered.
        /// </summary>
        IEnumerable<IHierarchy> Hierarchies { get; }

        /// <summary>
        /// Gets or sets the selected hierarchy.
        /// </summary>
        IHierarchy SelectedHierarchy { get; set; }

        /// <summary>
        /// Gets the collection of levels for the currently selected hierarchy.
        /// </summary>
        IEnumerable<ILevel> Levels { get; }

        /// <summary>
        /// Gets or sets the selected level.
        /// </summary>
        ILevel SelectedLevel { get; set; }

        /// <summary>
        /// Gets the collection of ValueFilterConditions that this condition can apply.
        /// </summary>
        IEnumerable<ValueFilterConditionWrapper> ValueFilterConditions { get; }

        /// <summary>
        /// Gets or sets the selected condition.
        /// </summary>
        ValueFilterConditionWrapper SelectedValueFilterCondition { get; set; }

        /// <summary>
        /// Gets or sets the value for this condition.
        /// </summary>
        double? Value { get; }

        /// <summary>
        /// Gets or sets the text value for this condition.
        /// </summary>
        string TextValue { get; set; }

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
