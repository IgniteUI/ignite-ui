using System.Globalization;
using Infragistics.Olap.Data;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Linq;
using System.Windows.Data;
using System.ComponentModel;
using System;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents an implementation of the <see cref="IValueConditionViewModel"/> interface 
    /// used by the <see cref="FilterableMeasureViewModel"/>.
    /// </summary>
    public class ValueConditionViewModel : ViewModelBase, IValueConditionViewModel
    {
        #region Members

        private IEnumerable<ValueFilterConditionWrapper> _valueFilterConditions;
        private bool? _allowTopConditions = null;
        private CommonStateNotifier<IDictionary<ILevel, IValueConditionViewModel>> _topConditionViewModelsNotifier;

        #endregion // Members

        #region Constructors

        /// <summary>
        /// A constructor that creates a new condition view model without selected fields.
        /// </summary>
        /// <param name="hierarchies">A collection of hierarchies that this VM can filter.</param>
        /// <param name="supportedValueConditions">A collection of supported value conditions.</param>
        /// <param name="supportedTopValueConditions">A collection of suppored top value conditions.</param>
        /// <param name="topConditionViewModelsNotifier">A <see cref="CommonStateNotifier"/> for the top condition view models.</param>
        public ValueConditionViewModel(
            IMeasure measure,
            IEnumerable<IHierarchy> hierarchies,
            IEnumerable<ValueFilterCondition> supportedValueConditions,
            IEnumerable<TopValueFilterCondition> supportedTopValueConditions,
            CommonStateNotifier<IDictionary<ILevel, IValueConditionViewModel>> topConditionViewModelsNotifier)
            : this(measure, null, hierarchies, null, supportedValueConditions, supportedTopValueConditions, topConditionViewModelsNotifier)
        {
        }

        /// <summary>
        /// A constructor that creates a new condition view model for a specified expression and hierarchy level.
        /// Note only one of the valueExpression and topValueExpression arguments can be specified.
        /// </summary>
        /// <param name="measure">The measure this model fill apply filters for.</param>
        /// <param name="expression">The expression this viewmodel will present.</param>
        /// <param name="hierarchies">A collection of hierarchies that this VM can filter.</param>
        /// <param name="selectedLevel">The selected level for this VM.</param>
        /// <param name="supportedValueConditions">A collection of supported value conditions.</param>
        /// <param name="valueExpression">A value expression that this VM should represent.</param>
        /// <param name="supportedTopValueConditions">A collection of suppored top value conditions.</param>
        /// <param name="topValueExpression">A top value expression that this VM should represent.</param>
        /// <param name="topConditionViewModelsNotifier">A <see cref="CommonStateNotifier"/> for the top condition view models.</param>
        public ValueConditionViewModel(
            IMeasure measure,
            IFilterExpression expression,
            IEnumerable<IHierarchy> hierarchies,
            ILevel selectedLevel,
            IEnumerable<ValueFilterCondition> supportedValueConditions,
            IEnumerable<TopValueFilterCondition> supportedTopValueConditions,
            CommonStateNotifier<IDictionary<ILevel, IValueConditionViewModel>> topConditionViewModelsNotifier)
        {
            this.Measure = measure;

            this._topConditionViewModelsNotifier = topConditionViewModelsNotifier;
            this._topConditionViewModelsNotifier.OnNotify += TopConditionViewModelsNotifierNotification;

            List<ValueFilterConditionWrapper> valueFilterConditions = new List<ValueFilterConditionWrapper>();
            foreach (var valueCondition in supportedValueConditions)
            {
                ValueFilterConditionWrapper condition = ValueFilterConditionWrapper.Resolve(valueCondition, null, null);
                if (condition != null)
                {
                    valueFilterConditions.Add(condition);
                }
            }
            foreach (var topValueCondition in supportedTopValueConditions)
            {
                ValueFilterConditionWrapper topCondition = ValueFilterConditionWrapper.Resolve(null, topValueCondition, true);
                if (topCondition != null)
                {
                    valueFilterConditions.Add(topCondition);
                }

                ValueFilterConditionWrapper bottomCondition = ValueFilterConditionWrapper.Resolve(null, topValueCondition, false);
                if (bottomCondition != null)
                {
                    valueFilterConditions.Add(bottomCondition);
                }
            }

            this._valueFilterConditions = valueFilterConditions.OrderBy(o => o.Order);

            this._hierarchies = hierarchies;
            if (selectedLevel != null)
            {
                this.SelectedHierarchy = selectedLevel.ParentHierarchy;
                this.SelectedLevel = selectedLevel;
            }
            else
            {
                //use the property to trigger an update of the Levels and SelectedLevel properties if required
                this.SelectedHierarchy = this._hierarchies.FirstOrDefault();
            }

            UpdateValueFilterConditions(false);

            if (expression is ValueConditionExpression)
            {
                this.ValueExpression = (ValueConditionExpression)expression;
                this.TopValueExpression = new TopValueConditionExpression();

                this.SelectedValueFilterCondition =
                    this._filteredValueFilterConditions
                    .FirstOrDefault(o => o.Condition == this.ValueExpression.Condition);

                if (this.ValueExpression.Condition != Olap.ValueFilterCondition.Between &&
                    this.ValueExpression.Condition != Olap.ValueFilterCondition.NotBetween)
                {
                    this.TextValue = this.ValueExpression.Values[0].ToString();
                }
                else
                {
                    //TODO case for Between or NotBetween conditions
                }
            }
            else if (expression is TopValueConditionExpression)
            {
                this.ValueExpression = new ValueConditionExpression();
                this.TopValueExpression = (TopValueConditionExpression)expression;

                this.SelectedValueFilterCondition =
                    this._filteredValueFilterConditions
                    .FirstOrDefault(o =>
                        o.TopCondition == this.TopValueExpression.Condition &&
                        o.IsTop == this.TopValueExpression.IsTop);

                this.TextValue = this.TopValueExpression.Value.ToString();
            }
            else
            {
                this.ValueExpression = new ValueConditionExpression();
                this.TopValueExpression = new TopValueConditionExpression();
            }

            UpdateIsComplete();
        }

        #endregion // Constructors

        #region IValueConditionViewModel

        /// <summary>
        /// See <see cref="ILabelConditionViewModel.Measure"/>.
        /// </summary>
        public IMeasure Measure { get; private set; }

        /// <summary>
        /// See <see cref="ILabelConditionViewModel.ValueExpression"/>.
        /// </summary>
        public ValueConditionExpression ValueExpression { get; private set; }

        /// <summary>
        /// See <see cref="ILabelConditionViewModel.TopValueExpression"/>.
        /// </summary>
        public TopValueConditionExpression TopValueExpression { get; private set; }

        private IEnumerable<IHierarchy> _hierarchies;
        /// <summary>
        /// See <see cref="IValueConditionViewModel.Hierarchies"/>.
        /// </summary>
        public IEnumerable<IHierarchy> Hierarchies
        {
            get { return this._hierarchies; }
        }

        private IHierarchy _selectedHierarchy;
        /// <summary>
        /// See <see cref="IValueConditionViewModel.SelectedHierarchy"/>.
        /// </summary>
        public IHierarchy SelectedHierarchy
        {
            get
            {
                return this._selectedHierarchy;
            }
            set
            {
                if (this._selectedHierarchy != value)
                {
                    this._selectedHierarchy = value;

                    this.OnPropertyChanged("SelectedHierarchy");

                    if (this._selectedHierarchy != null && this._selectedHierarchy.Levels != null)
                    {
                        if (this._selectedHierarchy.AllMember == null)
                        {
                            this.Levels = this._selectedHierarchy.Levels.ToList();
                        }
                        else
                        {
                            this.Levels = this._selectedHierarchy.Levels.Skip(1).ToList();
                        }

                        this.SelectedLevel = this._levels.FirstOrDefault();
                    }

                    UpdateIsComplete();
                }
            }
        }

        private IEnumerable<ILevel> _levels;
        /// <summary>
        /// See <see cref="IValueConditionViewModel.Levels"/>.
        /// </summary>
        public IEnumerable<ILevel> Levels
        {
            get { return this._levels; }
            private set
            {
                if (this._levels != value)
                {
                    this._levels = value;

                    this.OnPropertyChanged("Levels");
                }
            }
        }

        private ILevel _selectedLevel;
        /// <summary>
        /// See <see cref="IValueConditionViewModel.SelectedLevel"/>.
        /// </summary>
        public ILevel SelectedLevel
        {
            get
            {
                return this._selectedLevel;
            }
            set
            {
                if (this._selectedLevel != value)
                {
                    this.SelectedValueFilterCondition = null;

                    this._selectedLevel = value;

                    this.OnPropertyChanged("SelectedLevel");

                    UpdateValueFilterConditions(true);
                    UpdateIsComplete();
                }
            }
        }

        private IEnumerable<ValueFilterConditionWrapper> _filteredValueFilterConditions;
        /// <summary>
        /// See <see cref="IValueConditionViewModel.ValueFilterConditions"/>.
        /// </summary>
        public IEnumerable<ValueFilterConditionWrapper> ValueFilterConditions 
        {
            get { return this._filteredValueFilterConditions; }
        }

        private ValueFilterConditionWrapper _selectedValueFilterCondition;
        /// <summary>
        /// See <see cref="IValueConditionViewModel.SelectedValueFilterCondition"/>.
        /// </summary>
        public ValueFilterConditionWrapper SelectedValueFilterCondition
        {
            get
            {
                return this._selectedValueFilterCondition;
            }
            set
            {
                if (this._selectedValueFilterCondition != value)
                {
                    ValueFilterConditionWrapper oldValue = this._selectedValueFilterCondition;
                    this._selectedValueFilterCondition = value;

                    if (this.SelectedLevel != null)
                    {
                        bool oldValueIsTop = oldValue != null && oldValue.TopCondition != null;
                        bool newValueIsTop = value != null && value.TopCondition != null;

                        if (oldValueIsTop && !newValueIsTop)
                        {
                            this._topConditionViewModelsNotifier.State.Remove(this.SelectedLevel);
                            this._topConditionViewModelsNotifier.Notify(this);
                        }
                        else if (!oldValueIsTop && newValueIsTop)
                        {
                            this._topConditionViewModelsNotifier.State.Add(this.SelectedLevel, this);
                            this._topConditionViewModelsNotifier.Notify(this);
                        }
                    }

                    this.OnPropertyChanged("SelectedValueFilterCondition");

                    if (!string.IsNullOrWhiteSpace(this.TextValue))
                    {
                        //trigger a property change for TextValue to update its validation error
                        this.OnPropertyChanged("TextValue");
                    }

                    UpdateIsComplete();
                }
            }
        }

        public double? Value
        {
            get
            {
                double dvalue;
                if (this.TextValue != null && double.TryParse(this.TextValue.Trim(), out dvalue))
                {
                    return dvalue;
                }
                else
                {
                    return null;
                }
            }
        }

        private string _textValue;
        /// <summary>
        /// See <see cref="IValueConditionViewModel.TextValue"/>.
        /// </summary>
        public string TextValue
        {
            get
            {
                return this._textValue;
            }
            set
            {
                if (this._textValue != value)
                {
                    this._textValue = value;

                    this.OnPropertyChanged("TextValue");

                    UpdateIsComplete();
                }
            }
        }

        private bool _isComplete;
        /// <summary>
        /// See <see cref="IValueConditionViewModel.IsComplete"/>.
        /// </summary>
        public bool IsComplete
        {
            get
            {
                return this._isComplete;
            }
            private set
            {
                if (this._isComplete != value)
                {
                    this._isComplete = value;

                    this.OnPropertyChanged("IsComplete");
                }
            }
        }

        /// <summary>
        /// See <see cref="IValueConditionViewModel.UpdateExpression()"/>.
        /// </summary>
        public void UpdateExpression()
        {
            if (!this.IsComplete)
            {
                throw new Exception(SR.GetString("AF_UpdateIncompleteValueVMException"));
            }

            if (this.SelectedValueFilterCondition.Condition.HasValue)
            {
                this.ValueExpression.Level = this.SelectedLevel;
                this.ValueExpression.Measure = this.Measure;
                this.ValueExpression.Condition = this.SelectedValueFilterCondition.Condition.Value;
                this.ValueExpression.Values = new List<double> { this.Value.Value };
            }
            else if (this.SelectedValueFilterCondition.TopCondition.HasValue &&
                    this.SelectedValueFilterCondition.IsTop.HasValue)
            {
                this.TopValueExpression.Level = this.SelectedLevel;
                this.TopValueExpression.Measure = this.Measure;
                this.TopValueExpression.Condition = this.SelectedValueFilterCondition.TopCondition.Value;
                this.TopValueExpression.IsTop = this.SelectedValueFilterCondition.IsTop.Value;
                this.TopValueExpression.Value = this.Value.Value;
            }
        }

        /// <summary>
        /// See <see cref="IValueConditionViewModel.Destroy()"/>.
        /// </summary>
        public void Destroy()
        {
            if (this._topConditionViewModelsNotifier.State.ContainsKey(this.SelectedLevel) &&
                this._topConditionViewModelsNotifier.State[this.SelectedLevel] == this)
            {
                this._topConditionViewModelsNotifier.State.Remove(this.SelectedLevel);
                this._topConditionViewModelsNotifier.Notify(this);
            }
            this._topConditionViewModelsNotifier.OnNotify -= TopConditionViewModelsNotifierNotification;
        }

        #endregion // IValueConditionViewModel

        #region IDataErrorInfo

        /// <summary>
        /// See <see cref="IDataErrorInfo.Error"/>.
        /// </summary>
        public string Error
        {
            get { return null; }
        }

        /// <summary>
        /// See <see cref="IDataErrorInfo.this[string]"/>.
        /// </summary>
        public string this[string columnName]
        {
            get
            {
                if (columnName == "TextValue")
                {
                    return this.ValidateValue();
                }

                return null;
            }
        }

        #endregion

        #region Methods

        #region Private

        private void TopConditionViewModelsNotifierNotification(
            object sender, 
            CommonStateNotifierEventArgs<IDictionary<ILevel, IValueConditionViewModel>> e)
        {
            if (sender != this)
            {
                this.UpdateValueFilterConditions(true);
            }
        }

        private void UpdateValueFilterConditions(bool triggerPropertyChanged)
        {
            bool allowTopConditions = 
                this.SelectedLevel == null ||
                this._topConditionViewModelsNotifier.State.ContainsKey(this.SelectedLevel) == false ||
                this._topConditionViewModelsNotifier.State[this.SelectedLevel] == this;

            if (this._allowTopConditions.HasValue &&
                this._allowTopConditions.Value == allowTopConditions)
            {
                return;
            }

            this._allowTopConditions = allowTopConditions;

            if (allowTopConditions)
            {
                this._filteredValueFilterConditions = this._valueFilterConditions;
            }
            else
            {
                this._filteredValueFilterConditions = this._valueFilterConditions.Where(o => o.TopCondition == null);
            }

            if (triggerPropertyChanged)
            {
                var selectedCondition = this._selectedValueFilterCondition;
                this.SelectedValueFilterCondition = null;
                this.OnPropertyChanged("ValueFilterConditions");
                this.SelectedValueFilterCondition = selectedCondition;
            }
        }

        private void UpdateIsComplete()
        {
            IsComplete =
                SelectedHierarchy != null &&
                SelectedLevel != null &&
                SelectedValueFilterCondition != null &&
                Value != null;
        }

        private string ValidateValue()
        {
            if (this.SelectedValueFilterCondition == null || string.IsNullOrEmpty(this.TextValue))
            {
                return null;
            }

            if (!this.Value.HasValue)
            {
                return SR.GetString("AF_Validation_ValueMustBeNumber");
            }


            if (this.SelectedValueFilterCondition.TopCondition.HasValue)
            {
                switch (this.SelectedValueFilterCondition.TopCondition.Value)
                {
                    case TopValueFilterCondition.Items:
                        if (this.Value.Value <= 0)
                        {
                            return SR.GetString("AF_Validation_ValueMustBeGreaterThan0");
                        }
                        break;
                    case TopValueFilterCondition.Percent:
                        if (this.Value.Value < 0 || this.Value.Value > 100)
                        {
                            return SR.GetString("AF_Validation_ValueMustBeBetween0And100");
                        }
                        break;
                    case TopValueFilterCondition.Sum:
                        break;
                }
            }

            if (this.SelectedValueFilterCondition.Condition.HasValue)
            {
                switch (this.SelectedValueFilterCondition.Condition.Value)
                {
                    case ValueFilterCondition.Equals:
                        break;
                    case ValueFilterCondition.DoesNotEqual:
                        break;
                    case ValueFilterCondition.GreaterThan:
                        break;
                    case ValueFilterCondition.GreaterThanOrEqualTo:
                        break;
                    case ValueFilterCondition.LessThan:
                        break;
                    case ValueFilterCondition.LessThanOrEqualTo:
                        break;
                    case ValueFilterCondition.Between:
                        break;
                    case ValueFilterCondition.NotBetween:
                        break;
                    default:
                        break;
                }
            }

            return null;
        }

        #endregion // Private

        #endregion // Methods
    }

    /// <summary>
    /// A base class for all value conditions wrappers that are used to display a condition in the UI.
    /// </summary>
    public abstract class ValueFilterConditionWrapper
    {
        /// <summary>
        /// Resolves a <see cref="ValueFilterCondition"/> or <see cref="TopValueFilterCondition"/> 
        /// into a <see cref="ValueFilterConditionWrapper"/> wrapper.
        /// </summary>
        /// <remarks>
        /// Only one of the valueCondition and topValueCondition arguments should be specified 
        /// and isTop should be specified only when topValueCondition is present.
        /// </remarks>
        /// <param name="valueCondition">The value condition for which to create a wrapper.</param>
        /// <param name="topValueCondition">The top value condition for which to create a wrapper. </param>
        /// <param name="isTop">Specifies wheter the top value condtion is in TOP or BOTTOM form.</param>
        /// <returns>A <see cref="ValueFilterConditionWrapper"/> wrapper for the specified condition.</returns>
        public static ValueFilterConditionWrapper Resolve(
            ValueFilterCondition? valueCondition, 
            TopValueFilterCondition? topValueCondition,
            bool? isTop)
        {
            if (valueCondition.HasValue == topValueCondition.HasValue ||
                topValueCondition.HasValue != isTop.HasValue)
            {
                //sanity check
                return null;
            }

            if (valueCondition.HasValue)
            {
                switch (valueCondition.Value)
                {
                    case ValueFilterCondition.Equals:
                        return new EqualsValueFilterConditionWrapper();
                    case ValueFilterCondition.DoesNotEqual:
                        return new DoesNotEqualValueFilterConditionWrapper();
                    case ValueFilterCondition.GreaterThan:
                        return new GreaterThanValueFilterConditionWrapper();
                    case ValueFilterCondition.GreaterThanOrEqualTo:
                        return new GreaterThanOrEqualToValueFilterConditionWrapper();
                    case ValueFilterCondition.LessThan:
                        return new LessThanValueFilterConditionWrapper();
                    case ValueFilterCondition.LessThanOrEqualTo:
                        return new LessThanOrEqualToValueFilterConditionWrapper();
                    //case ValueFilterConditions.Between:
                    //    return new BetweenValueFilterConditionWrapper();
                    //case ValueFilterConditions.NotBetween:
                    //    return new NotBetweenValueFilterConditionWrapper();
                    default:
                        return null;
                }
            }

            if (topValueCondition.HasValue && isTop.HasValue)
            {
                switch (topValueCondition.Value)
                {
                    case TopValueFilterCondition.Items:
                        return isTop.Value ? 
                            (ValueFilterConditionWrapper)new TopItemsValueFilterConditionWrapper() :
                            (ValueFilterConditionWrapper)new BottomItemsValueFilterConditionWrapper();
                    case TopValueFilterCondition.Percent:
                        return isTop.Value ? 
                            (ValueFilterConditionWrapper)new TopPercentValueFilterConditionWrapper() : 
                            (ValueFilterConditionWrapper)new BottomPercentValueFilterConditionWrapper();
                    case TopValueFilterCondition.Sum:
                        return isTop.Value
                                   ? (ValueFilterConditionWrapper)new TopSumValueFilterConditionWrapper()
                                   : (ValueFilterConditionWrapper)new BottomSumValueFilterConditionWrapper();
                    default:
                        return null;
                }
            }

            return null;
        }

        /// <summary>
        /// Gets an integer that should be used for ordering the condition wrappers.
        /// </summary>
        public abstract int Order { get; }

        /// <summary>
        /// Gets the display name for the condition wrapper.
        /// </summary>
        public abstract string DisplayName { get; }

        /// <summary>
        /// Gets the value condition for the condition wrapper. Returns null in case of top value condition.
        /// </summary>
        public abstract ValueFilterCondition? Condition { get; }

        /// <summary>
        /// Gets the top value condition for the condition wrapper. Returns null in case of value condition.
        /// </summary>
        public abstract TopValueFilterCondition? TopCondition { get; }

        /// <summary>
        /// Specifies wheter the top condition is in TOP or BOTTOM form.
        /// True for top, False for bottom, null if the wrapper is for a value condition.
        /// </summary>
        public abstract bool? IsTop { get; }
    }

    /// <summary>
    /// A wrapper for the <see cref="TopValueFilterCondition.Items"/> condition in TOP form.
    /// </summary>
    public class TopItemsValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 1; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_TopItems"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return TopValueFilterCondition.Items; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return true; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="TopValueFilterCondition.Percent"/> condition in TOP form.
    /// </summary>
    public class TopPercentValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 2; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_TopPercent"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return TopValueFilterCondition.Percent; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return true; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="TopValueFilterCondition.Sum"/> condition in TOP form.
    /// </summary>
    public class TopSumValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 3; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_TopSum"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return TopValueFilterCondition.Sum; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return true; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="TopValueFilterCondition.Items"/> condition in BOTTOM form.
    /// </summary>
    public class BottomItemsValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 4; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_BottomItems"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return TopValueFilterCondition.Items; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return false; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="TopValueFilterCondition.Percent"/> condition in BOTTOM form.
    /// </summary>
    public class BottomPercentValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 5; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_BottomPercent"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return TopValueFilterCondition.Percent; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return false; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="TopValueFilterCondition.Sum"/> condition in BOTTOM form.
    /// </summary>
    public class BottomSumValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 6; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_BottomSum"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return TopValueFilterCondition.Sum; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return false; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="ValueFilterCondition"/> Equals condition.
    /// </summary>
    public class EqualsValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 7; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_Equals"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return ValueFilterCondition.Equals; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return null; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="ValueFilterCondition.DoesNotEqual"/> condition.
    /// </summary>
    public class DoesNotEqualValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 8; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_DoesNotEqual"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return ValueFilterCondition.DoesNotEqual; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return null; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="ValueFilterCondition.GreaterThan"/> condition.
    /// </summary>
    public class GreaterThanValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 9; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_GreaterThan"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return ValueFilterCondition.GreaterThan; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return null; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="ValueFilterCondition.GreaterThanOrEqualTo"/> condition.
    /// </summary>
    public class GreaterThanOrEqualToValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 10; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_GreaterThanOrEqualTo"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return ValueFilterCondition.GreaterThanOrEqualTo; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return null; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="ValueFilterCondition.LessThan"/> condition.
    /// </summary>
    public class LessThanValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 11; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_LessThan"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return ValueFilterCondition.LessThan; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return null; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="ValueFilterCondition.LessThanOrEqualTo"/> condition.
    /// </summary>
    public class LessThanOrEqualToValueFilterConditionWrapper : ValueFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 12; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_LessThanOrEqualTo"); } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override ValueFilterCondition? Condition { get { return ValueFilterCondition.LessThanOrEqualTo; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.TopCondition"/>.
        /// </summary>
        public override TopValueFilterCondition? TopCondition { get { return null; } }

        /// <summary>
        /// See <see cref="ValueFilterConditionWrapper.IsTop"/>.
        /// </summary>
        public override bool? IsTop { get { return null; } }
    }

    ///// <summary>
    ///// A wrapper for the <see cref="ValueFilterConditions.Between"/> condition.
    ///// </summary>
    //public class BetweenValueFilterConditionWrapper : ValueFilterConditionWrapper
    //{
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.Order"/>.
    //    /// </summary>
    //    public override int Order { get { return 7; } }
    //
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.DisplayName"/>.
    //    /// </summary>
    //    public override string DisplayName { get { return SR.GetString("AF_Between"); } }
    //
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.Condition"/>.
    //    /// </summary>
    //    public override ValueFilterConditions Condition { get { return ValueFilterConditions.Between; } }
    //
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.TopCondition"/>.
    //    /// </summary>
    //    public override TopValueFilterConditions? TopCondition { get { return null; } }
    //
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.IsTop"/>.
    //    /// </summary>
    //    public override bool? IsTop { get { return null; } }
    //}

    ///// <summary>
    ///// A wrapper for the <see cref="ValueFilterConditions.NotBetween"/> condition.
    ///// </summary>
    //public class NotBetweenValueFilterConditionWrapper : ValueFilterConditionWrapper
    //{
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.Order"/>.
    //    /// </summary>
    //    public override int Order { get { return 8; } }
    //
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.DisplayName"/>.
    //    /// </summary>
    //    public override string DisplayName { get { return SR.GetString("AF_NotBetween"); } }
    //
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.Condition"/>.
    //    /// </summary>
    //    public override ValueFilterConditions Condition { get { return ValueFilterConditions.NotBetween; } }
    //
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.TopCondition"/>.
    //    /// </summary>
    //    public override TopValueFilterConditions? TopCondition { get { return null; } }
    //
    //    /// <summary>
    //    /// See <see cref="ValueFilterCondition.IsTop"/>.
    //    /// </summary>
    //    public override bool? IsTop { get { return null; } }
    //}
}
