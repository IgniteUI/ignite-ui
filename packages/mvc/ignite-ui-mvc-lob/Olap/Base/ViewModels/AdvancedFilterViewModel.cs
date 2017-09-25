using System;
using System.Collections.ObjectModel;
using System.ComponentModel;
using Infragistics.Olap.Data;
using System.Collections.Generic;
using System.Linq;

namespace Infragistics.Olap
{
    /// <summary>
    /// An implementation of the <see cref="IAdvancedFilterViewModel"/> interface used in the <see cref="FilterViewModelBase"/> view model.
    /// </summary>
    public class AdvancedFilterViewModel : ViewModelBase, IAdvancedFilterViewModel
    {
        #region Members

        private IEnumerable<LabelFilterCondition> _supportedLabelConditions;
        private List<ILabelConditionViewModel> _newConditions;
        private List<ILabelConditionViewModel> _removedConditions;

        #endregion // Members

        #region Constructors

        /// <summary>
        /// Constructor for the <see cref="AdvancedFilterViewModel"/> class.
        /// </summary>
        /// <param name="olapViewModel">The <see cref="IOlapViewModel"/> for the measure.</param>
        public AdvancedFilterViewModel(IFilterViewModel filterViewModel, IOlapViewModel olapViewModel, IHierarchy hierarchy)
        {
            ISupportFilters filterableViewModel = olapViewModel as ISupportFilters;
            if (filterableViewModel == null)
            {
                return;
            }

            this._supportedLabelConditions = filterableViewModel.SupportedLabelConditions;

            this.FilterViewModel = filterViewModel;
            this.OlapViewModel = olapViewModel;
            this.Hierarchy = hierarchy;
            this.LabelConditionViewModels = new ObservableCollection<ILabelConditionViewModel>();
        }

        #endregion // Constructors

        #region Methods

        #region Private

        private void UpdateConditionsDependentProperties()
        {
            this.HasConditions = this.LabelConditionViewModels.Count() > 0;
            this.HasTwoOrMoreConditions = this.LabelConditionViewModels.Count() > 1;
            this.LastLabelConditionViewModel = this.LabelConditionViewModels.LastOrDefault();
        }

        #endregion // Private

        #endregion // Methods

        #region IAdvancedFilterViewModel

        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.OlapViewModel"/>.
        /// </summary>
        public IOlapViewModel OlapViewModel { get; private set; }

        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.FilterViewModel"/>.
        /// </summary>
        public IFilterViewModel FilterViewModel { get; private set; }

        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.Hierarchy"/>.
        /// </summary>
        public IHierarchy Hierarchy { get; private set; }

        private bool _filterByAll = true;
        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.FilterByAll"/>.
        /// </summary>
        public bool FilterByAll
        {
            get
            {
                return this._filterByAll;
            }
            set
            {
                if (this._filterByAll != value)
                {
                    this._filterByAll = value;

                    this.OnPropertyChanged("FilterByAll");
                }
            }
        }

        private bool _hasConditions;
        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.HasConditions"/>.
        /// </summary>
        public bool HasConditions
        {
            get
            {
                return this._hasConditions;
            }
            private set
            {
                if (this._hasConditions != value)
                {
                    this._hasConditions = value;

                    this.OnPropertyChanged("HasConditions");
                }
            }
        }

        private bool _hasTwoOrMoreConditions;
        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.HasTwoOrMoreConditions"/>.
        /// </summary>
        public bool HasTwoOrMoreConditions
        {
            get
            {
                return this._hasTwoOrMoreConditions;
            }
            private set
            {
                if (this._hasTwoOrMoreConditions != value)
                {
                    this._hasTwoOrMoreConditions = value;

                    this.OnPropertyChanged("HasTwoOrMoreConditions");
                }
            }
        }

        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.LabelConditionViewModels"/>.
        /// </summary>
        public ObservableCollection<ILabelConditionViewModel> LabelConditionViewModels { get; private set; }

        private ILabelConditionViewModel _lastLabelConditionViewModel;
        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.LastLabelConditionViewModel"/>.
        /// </summary>
        public ILabelConditionViewModel LastLabelConditionViewModel
        {
            get
            {
                return this._lastLabelConditionViewModel;
            }
            private set
            {
                if (this._lastLabelConditionViewModel != value)
                {
                    this._lastLabelConditionViewModel = value;

                    this.OnPropertyChanged("LastLabelConditionViewModel");
                }
            }
        }

        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.AddLabelCondition()"/>.
        /// </summary>
        public void AddLabelCondition()
        {
            LabelConditionViewModel newCondition;

            if (this.LastLabelConditionViewModel == null)
            {
                newCondition = new LabelConditionViewModel(
                    null,
                    this.FilterViewModel,
                    this._supportedLabelConditions,
                    null,
                    null,
                    null);
            }
            else
            {
                newCondition = new LabelConditionViewModel(
                    null,
                    this.FilterViewModel,
                    this._supportedLabelConditions,
                    this.LastLabelConditionViewModel.SelectedLevel,
                    null,
                    null);
            }

            this._newConditions.Add(newCondition);
            this.LabelConditionViewModels.Add(newCondition);
            this.UpdateConditionsDependentProperties();
        }

        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.RemoveLabelCondition(ILabelConditionViewModel)"/>.
        /// </summary>
        /// <param name="condition"></param>
        public void RemoveLabelCondition(ILabelConditionViewModel condition)
        {
            condition.Destroy();

            if (this._newConditions.Contains(condition))
            {
                this._newConditions.Remove(condition);
            }
            else
            {
                this._removedConditions.Add(condition);
            }
            
            this.LabelConditionViewModels.Remove(condition);
            this.UpdateConditionsDependentProperties();
        }

        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.ClearLabelConditions()"/>.
        /// </summary>
        public void ClearLabelConditions()
        {
            foreach (var condition in this.LabelConditionViewModels)
            {
                condition.Destroy();

                if (this._newConditions.Contains(condition))
                {
                    this._newConditions.Remove(condition);
                }
                else
                {
                    this._removedConditions.Add(condition);
                }
            }

            this.LabelConditionViewModels.Clear();
            this.UpdateConditionsDependentProperties();
        }

        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.ApplyConditions()"/>.
        /// </summary>
        public void ApplyConditions()
        {
            ISupportFilters filterableViewModel = this.OlapViewModel as ISupportFilters;
            if (filterableViewModel != null)
            {
                Action<IFilterExpression> removeGroup = (e) =>
                {
                    if (e.Group != null)
                    {
                        e.Group.Expressions.Remove(e);
                        e.Group = null;
                    }
                };

                Action<IFilterExpression, IFilterExpressionGroup> addGroup = (e, g) =>
                {
                    if (e.Group != null)
                    {
                        e.Group.Expressions.Remove(e);
                    }
                    e.Group = g;
                    g.Expressions.Add(e);
                };

                List<IFilterExpression> filterExpressions;
                if (filterableViewModel.FilterExpressions != null)
                {
                    filterExpressions = filterableViewModel.FilterExpressions.ToList();
                }
                else
                {
                    filterExpressions = new List<IFilterExpression>();
                }

                List<ILabelConditionViewModel> incompleteViewModels = new List<ILabelConditionViewModel>();
                List<ILabelConditionViewModel> completeViewModels = new List<ILabelConditionViewModel>();
                foreach (var vm in this.LabelConditionViewModels)
                {
                    if (vm.IsComplete)
                    {
                        vm.UpdateExpression();
                        completeViewModels.Add(vm);
                    }
                    else
                    {
                        incompleteViewModels.Add(vm);
                    }
                }

                foreach (var vm in incompleteViewModels)
                {
                    this.RemoveLabelCondition(vm);
                }

                foreach (var removedCondition in this._removedConditions)
                {
                    removeGroup(removedCondition.Expression);
                    filterExpressions.Remove(removedCondition.Expression);
                }

                var oldConditions = completeViewModels.Except(this._newConditions);
                LogicalFilterExpressionGroup group =
                    oldConditions
                    .Select(c => c.Expression.Group)
                    .Where(g => g != null)
                    .OfType<LogicalFilterExpressionGroup>()
                    .FirstOrDefault();

                if (group == null)
                {
                    group = new LogicalFilterExpressionGroup();
                }

                if (this.FilterByAll)
                {
                    group.Operator = LogicalFilterExpressionGroupOperator.And;
                }
                else
                {
                    group.Operator = LogicalFilterExpressionGroupOperator.Or;
                }

                foreach (var newCondition in this._newConditions)
                {
                    addGroup(newCondition.Expression, group);
                    filterExpressions.Add(newCondition.Expression);
                }

                foreach (var oldCondition in oldConditions)
                {
                    addGroup(oldCondition.Expression, group);
                }

                filterableViewModel.FilterExpressions = filterExpressions;
            }
        }

        /// <summary>
        /// See <see cref="IAdvancedFilterViewModel.FillConditions()"/>.
        /// </summary>
        public void FillConditions()
        {
            ISupportFilters filterableViewModel = this.OlapViewModel as ISupportFilters;
            if (filterableViewModel != null && filterableViewModel.FilterExpressions != null)
            {
                this.ClearLabelConditions();

                var hierarchyExpressions =
                    filterableViewModel.FilterExpressions
                    .OfType<LabelConditionExpression>()
                    .Where(e => e.Level.ParentHierarchy == this.Hierarchy);

                foreach (var expression in hierarchyExpressions)
                {
                    var vm = new LabelConditionViewModel(
                        expression,
                        this.FilterViewModel, 
                        this._supportedLabelConditions,
                        expression.Level,
                        expression.Condition,
                        expression.Values.ToArray());
                    this.LabelConditionViewModels.Add(vm);
                }

                IFilterExpression firstExpression = hierarchyExpressions.FirstOrDefault();
                LogicalFilterExpressionGroup logicalFilterExpressionGroup = null;
                if (firstExpression != null)
                {
                    logicalFilterExpressionGroup = firstExpression.Group as LogicalFilterExpressionGroup;
                }

                this.FilterByAll = logicalFilterExpressionGroup == null || logicalFilterExpressionGroup.Operator == LogicalFilterExpressionGroupOperator.And;
            }
            else
            {
                this.ClearLabelConditions();
            }

            this.UpdateConditionsDependentProperties();

            this._newConditions = new List<ILabelConditionViewModel>();
            this._removedConditions = new List<ILabelConditionViewModel>();
        }

        #endregion // IAdvancedFilterViewModel
    }
}
