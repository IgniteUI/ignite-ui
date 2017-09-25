using Infragistics.Olap.Data;
using System.Collections.ObjectModel;
using System.Collections.Generic;
using System.Linq;
using System.ComponentModel;
using System.Collections.Specialized;
using System;

namespace Infragistics.Olap
{
    /// <summary>
    /// An implementation of the <see cref="IFilterableMeasureViewModel"/> interface used in the
    /// <see cref="BaseMeasureViewModel"/> and the <see cref="CalculatedMeasureViewModel"/> view models.
    /// </summary>
    public class FilterableMeasureViewModel : ViewModelBase, IFilterableMeasureViewModel
    {
        #region Members

        private IEnumerable<IHierarchy> _hierarchies;
        private IEnumerable<ValueFilterCondition> _supportedValueConditions;
        private IEnumerable<TopValueFilterCondition> _supportedTopValueConditions;
        private CommonStateNotifier<IDictionary<ILevel, IValueConditionViewModel>> _topConditionViewModelsNotifier =
            new CommonStateNotifier<IDictionary<ILevel,IValueConditionViewModel>>(
                new Dictionary<ILevel, IValueConditionViewModel>());
        private List<IValueConditionViewModel> _newConditions;
        private List<IValueConditionViewModel> _removedConditions;

        #endregion

        #region Constructors

        /// <summary>
        /// Constructor for the <see cref="FilterableMeasureViewModel"/> class.
        /// </summary>
        /// <param name="olapViewModel">The <see cref="IOlapViewModel"/> for the measure.</param>
        /// <param name="measure">The <see cref="IMeasure"/> that should be filtered.</param>
        public FilterableMeasureViewModel(IOlapViewModel olapViewModel, IMeasure measure)
        {
            ISupportFilters filterableViewModel = olapViewModel as ISupportFilters;
            if (filterableViewModel == null)
            {
                return;
            }

            this._supportedTopValueConditions = filterableViewModel.SupportedTopValueConditions;
            this._supportedValueConditions = filterableViewModel.SupportedValueConditions;
            this.OlapViewModel = olapViewModel;
            this.Measure = measure;

            this.ValueConditionViewModels = new ObservableCollection<IValueConditionViewModel>();

            if (this.OlapViewModel != null)
            {
                if (this.OlapViewModel.Rows != null)
                {
                    this.OlapViewModel.Rows.CollectionChanged += Rows_CollectionChanged;
                }
                if (this.OlapViewModel.Columns != null)
                {
                    this.OlapViewModel.Columns.CollectionChanged += Columns_CollectionChanged;
                }

                UpdateHierarchies();
            }
        }

        #endregion //Constructors

        #region Methods

        #region Private

        private void Columns_CollectionChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            UpdateHierarchies();
        }

        private void Rows_CollectionChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            UpdateHierarchies();
        }

        private void UpdateHierarchies()
        {
            if (this.OlapViewModel != null)
            {
                List<IFilterViewModel> filterViewModels = new List<IFilterViewModel>();
                if (this.OlapViewModel.Rows != null)
                {
                    filterViewModels.AddRange(this.OlapViewModel.Rows.OfType<IFilterViewModel>());
                }
                if (this.OlapViewModel.Columns != null)
                {
                    filterViewModels.AddRange(this.OlapViewModel.Columns.OfType<IFilterViewModel>());
                }

                this._hierarchies = filterViewModels.Select(vm => vm.Hierarchy);
                this.HasHierarchies = this._hierarchies.Any();

                this.HierarchiesWithoutTotals = this._hierarchies.Where(h => h.AllMember == null && h.Levels.Count <= 1);
                this.HasHierarchiesWithoutTotals = this._hierarchiesWithoutTotals.Any();
            }
        }

        private void AddValueConditionImpl(IValueConditionViewModel condition)
        {
            this._newConditions.Add(condition);
            this.ValueConditionViewModels.Add(condition);
            UpdateConditionsDependentProperties();
        }

        private void RemoveValueConditionImpl(IValueConditionViewModel condition)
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

            this.ValueConditionViewModels.Remove(condition);
            UpdateConditionsDependentProperties();
        }

        private void ClearValueConditionsImpl()
        {
            foreach (var condition in this.ValueConditionViewModels)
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

            this.ValueConditionViewModels.Clear();
            UpdateConditionsDependentProperties();
        }

        private void UpdateConditionsDependentProperties()
        {
            this.HasConditions = this.ValueConditionViewModels.Count() > 0;
            this.HasTwoOrMoreConditions = this.ValueConditionViewModels.Count() > 1;
            this.LastValueConditionViewModel = this.ValueConditionViewModels.LastOrDefault();
        }

        #endregion // Private

        #endregion // Methods

        #region IFilterableMeasureViewModel

        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.OlapViewModel"/>.
        /// </summary>
        public IOlapViewModel OlapViewModel { get; private set; }

        private bool _hasHierarchies;
        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.HasHierarchies"/>.
        /// </summary>
        public bool HasHierarchies
        {
            get
            {
                return this._hasHierarchies;
            }
            private set
            {
                if (this._hasHierarchies != value)
                {
                    this._hasHierarchies = value;

                    this.OnPropertyChanged("HasHierarchies");
                }
            }
        }

        private bool _hasHierarchiesWithoutTotals;
        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.HasHierarchiesWithoutTotals"/>.
        /// </summary>
        public bool HasHierarchiesWithoutTotals
        {
            get
            {
                return this._hasHierarchiesWithoutTotals;
            }
            private set
            {
                if (this._hasHierarchiesWithoutTotals != value)
                {
                    this._hasHierarchiesWithoutTotals = value;

                    this.OnPropertyChanged("HasHierarchiesWithoutTotals");
                }
            }
        }

        private IEnumerable<IHierarchy> _hierarchiesWithoutTotals;
        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.HierarchiesWithoutTotals"/>.
        /// </summary>
        public IEnumerable<IHierarchy> HierarchiesWithoutTotals
        {
            get
            {
                return this._hierarchiesWithoutTotals;
            }
            private set
            {
                if (this._hierarchiesWithoutTotals != value)
                {
                    this._hierarchiesWithoutTotals = value;

                    this.OnPropertyChanged("HierarchiesWithoutTotals");
                }
            }
        }

        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.Measure"/>.
        /// </summary>
        public IMeasure Measure { get; private set; }

        private bool _filterByAll = true;
        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.FilterByAll"/>.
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

        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.ValueConditionViewModels"/>.
        /// </summary>
        public ObservableCollection<IValueConditionViewModel> ValueConditionViewModels { get; private set; }

        private bool _hasConditions;
        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.HasConditions"/>.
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
        /// See <see cref="IFilterableMeasureViewModel.HasTwoOrMoreConditions"/>.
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

        private IValueConditionViewModel _lastValueConditionViewModel;
        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.LastValueConditionViewModel"/>.
        /// </summary>
        public IValueConditionViewModel LastValueConditionViewModel
        {
            get
            {
                return this._lastValueConditionViewModel;
            }
            private set
            {
                if (this._lastValueConditionViewModel != value)
                {
                    this._lastValueConditionViewModel = value;

                    this.OnPropertyChanged("LastValueConditionViewModel");
                }
            }
        }

        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.AddValueCondition()"/>.
        /// </summary>
        public void AddValueCondition()
        {
            ValueConditionViewModel vm;

            if (this.LastValueConditionViewModel == null)
            {
                vm = new ValueConditionViewModel(
                        this.Measure,
                        this._hierarchies,
                        this._supportedValueConditions,
                        this._supportedTopValueConditions,
                        this._topConditionViewModelsNotifier);
            }
            else
            {
                vm = new ValueConditionViewModel(
                        this.Measure,
                        null,
                        this._hierarchies,
                        this.LastValueConditionViewModel.SelectedLevel,
                        this._supportedValueConditions,
                        this._supportedTopValueConditions,
                        this._topConditionViewModelsNotifier);
            }

            this.AddValueConditionImpl(vm);
        }

        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.RemoveValueCondition(IValueConditionViewModel)"/>.
        /// </summary>
        /// <param name="condition"></param>
        public void RemoveValueCondition(IValueConditionViewModel condition)
        {
            this.RemoveValueConditionImpl(condition);
        }

        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.ClearValueConditions()"/>.
        /// </summary>
        public void ClearValueConditions()
        {
            this.ClearValueConditionsImpl();
        }

        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.ApplyConditions()"/>.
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

                List<IValueConditionViewModel> incompleteViewModels = new List<IValueConditionViewModel>();
                List<IValueConditionViewModel> completeViewModels = new List<IValueConditionViewModel>();
                foreach (var vm in this.ValueConditionViewModels)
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
                    this.RemoveValueConditionImpl(vm);
                }

                foreach (var removedCondition in this._removedConditions)
                {
                    removeGroup(removedCondition.ValueExpression);
                    filterExpressions.Remove(removedCondition.ValueExpression);

                    removeGroup(removedCondition.TopValueExpression);
                    filterExpressions.Remove(removedCondition.TopValueExpression);
                }

                var oldConditions = completeViewModels.Except(this._newConditions);
                LogicalFilterExpressionGroup group =
                    oldConditions
                    .SelectMany(c => new List<IFilterExpressionGroup> { c.ValueExpression.Group, c.TopValueExpression.Group })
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
                    if (newCondition.SelectedValueFilterCondition.Condition.HasValue)
                    {
                        addGroup(newCondition.ValueExpression, group);
                        filterExpressions.Add(newCondition.ValueExpression);
                    }
                    else
                    {
                        addGroup(newCondition.TopValueExpression, group);
                        filterExpressions.Add(newCondition.TopValueExpression);
                    }
                }

                foreach (var oldCondition in oldConditions)
                {
                    //make sure we remove the unused expression in case the type(value/topvalue) has been changed
                    if (oldCondition.SelectedValueFilterCondition.Condition.HasValue)
                    {
                        addGroup(oldCondition.ValueExpression, group);
                        removeGroup(oldCondition.TopValueExpression);
                        int index = filterExpressions.IndexOf(oldCondition.TopValueExpression);
                        if (index >= 0)
                        {
                            filterExpressions.Remove(oldCondition.TopValueExpression);
                            filterExpressions.Insert(index, oldCondition.ValueExpression);
                        }
                    }
                    else
                    {
                        addGroup(oldCondition.TopValueExpression, group);
                        removeGroup(oldCondition.ValueExpression);
                        int index = filterExpressions.IndexOf(oldCondition.ValueExpression);
                        if (index >= 0)
                        {
                            filterExpressions.Remove(oldCondition.ValueExpression);
                            filterExpressions.Insert(index, oldCondition.TopValueExpression);
                        }
                    }
                }

                filterableViewModel.FilterExpressions = filterExpressions;
            }
        }

        /// <summary>
        /// See <see cref="IFilterableMeasureViewModel.FillConditions()"/>.
        /// </summary>
        public void FillConditions()
        {
            ISupportFilters filterableViewModel = this.OlapViewModel as ISupportFilters;
            if (filterableViewModel != null && filterableViewModel.FilterExpressions != null)
            {
                this.ClearValueConditionsImpl();
                this._topConditionViewModelsNotifier.State.Clear();

                var measureExpressions =
                    filterableViewModel.FilterExpressions
                    .OfType<ValueConditionExpressionBase>()
                    .Where(e => e.Measure == this.Measure);

                foreach (var expression in measureExpressions)
                {
                    var vm = new ValueConditionViewModel(
                        this.Measure,
                        expression,
                        this._hierarchies,
                        expression.Level,
                        this._supportedValueConditions,
                        this._supportedTopValueConditions,
                        this._topConditionViewModelsNotifier);

                    this.ValueConditionViewModels.Add(vm);
                }

                IFilterExpression firstExpression = measureExpressions.FirstOrDefault();
                LogicalFilterExpressionGroup logicalFilterExpressionGroup = null;
                if (firstExpression != null)
                {
                    logicalFilterExpressionGroup = firstExpression.Group as LogicalFilterExpressionGroup;
                }

                this.FilterByAll = logicalFilterExpressionGroup == null || logicalFilterExpressionGroup.Operator == LogicalFilterExpressionGroupOperator.And;
            }
            else
            {
                this.ClearValueConditions();
            }

            this.UpdateConditionsDependentProperties();

            this._newConditions = new List<IValueConditionViewModel>();
            this._removedConditions = new List<IValueConditionViewModel>();
        }

        #endregion // IFilterableMeasureViewModel
    }
}
