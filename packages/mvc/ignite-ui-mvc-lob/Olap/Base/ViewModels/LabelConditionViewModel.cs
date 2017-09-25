using Infragistics.Olap.Data;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Linq;
using System;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents an implementation of the <see cref="ILabelConditionViewModel"/> interface.
    /// </summary>
    public class LabelConditionViewModel : ViewModelBase, ILabelConditionViewModel
    {
        #region Members
        #endregion // Members

        #region Constructors

        /// <summary>
        /// A constructor that creates a new condition view model without selected fields.
        /// </summary>
        /// <param name="filterViewModel">The <see cref="IFilterViewModel"/> that this viewmodel is modifying.</param>
        /// <param name="labelConditions">A collection of supported label conditions</param>
        public LabelConditionViewModel(
            IFilterViewModel filterViewModel, 
            IEnumerable<LabelFilterCondition> labelConditions)
            : this(null, filterViewModel, labelConditions, null, null, null)
        {
        }

        /// <summary>
        /// A constructor that creates a new condition view model with a specified label contion.
        /// </summary>
        /// <param name="expression">The expression this viewmodel will present</param>
        /// <param name="filterViewModel">The <see cref="IFilterViewModel"/> that this viewmodel is modifying.</param>
        /// <param name="labelConditions">A collection of supported label conditions.</param>
        /// <param name="selectedLableCondition">The selcted label condion.</param>
        /// <param name="values">The values for the condition.</param>
        public LabelConditionViewModel(
            IFilterExpression expression,
            IFilterViewModel filterViewModel,
            IEnumerable<LabelFilterCondition> labelConditions, 
            ILevel selectedLevel,
            LabelFilterCondition? selectedLableCondition,
            string[] values)
        {
            if (expression == null)
            {
                this.Expression = new LabelConditionExpression();
            }
            else
            {
                this.Expression = expression;
            }

            List<LabelFilterConditionWrapper> labelFilterConditions = new List<LabelFilterConditionWrapper>();
            foreach (var condition in labelConditions)
            {
                //at the moment the UI supports all conditions except Between and NotBetween
                if (condition != LabelFilterCondition.Between &&
                    condition != LabelFilterCondition.NotBetween)
                {
                    labelFilterConditions.Add(LabelFilterConditionWrapper.Resolve(condition));
                }
            }


            if (filterViewModel.Hierarchy.AllMember == null)
            {
                this._levels = filterViewModel.Hierarchy.Levels.ToList();
            }
            else
            {
                this._levels = filterViewModel.Hierarchy.Levels.Skip(1).ToList();
            }

            if (!this._levels.Contains(selectedLevel))
            {
                this._selectedLevel = this._levels.FirstOrDefault();
            }
            else
            {
                this._selectedLevel = selectedLevel;
            }

            this._labelFilterConditions = labelFilterConditions.OrderBy(o => o.Order);

            if (selectedLableCondition.HasValue)
            {
                this.SelectedLabelFilterCondition =
                    this._labelFilterConditions
                    .FirstOrDefault(o => o.Condition == selectedLableCondition.Value);

                if (values != null && values.Length > 0)
                {
                    if (selectedLableCondition.Value != LabelFilterCondition.Between &&
                        selectedLableCondition.Value != LabelFilterCondition.NotBetween)
                    {
                        this._value = values[0];
                    }
                    else
                    {
                        //TODO case for Between or NotBetween conditions
                    }
                }
            }
            else
            {
                this.SelectedLabelFilterCondition =
                    this._labelFilterConditions
                    .FirstOrDefault();
            }

            this.FilterViewModel = filterViewModel;

            UpdateIsComplete();
        }

        #endregion // Constructors

        #region ILabelConditionViewModel // ILabelConditionViewModel

        /// <summary>
        /// See <see cref="ILabelConditionViewModel.Expression"/>.
        /// </summary>
        public IFilterExpression Expression { get; private set; }

        /// <summary>
        /// See <see cref="ILabelConditionViewModel.FilterViewModel"/>.
        /// </summary>
        public IFilterViewModel FilterViewModel { get; private set; }

        private IEnumerable<ILevel> _levels;
        /// <summary>
        /// See <see cref="ILabelConditionViewModel.Levels"/>.
        /// </summary>
        public IEnumerable<ILevel> Levels
        {
            get { return this._levels; }
        }

        private ILevel _selectedLevel;
        /// <summary>
        /// See <see cref="ILabelConditionViewModel.SelectedLevel"/>.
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
                    this._selectedLevel = value;

                    this.OnPropertyChanged("SelectedLevel");

                    UpdateIsComplete();
                }
            }
        }

        private IEnumerable<LabelFilterConditionWrapper> _labelFilterConditions;
        /// <summary>
        /// See <see cref="ILabelConditionViewModel.LabelFilterConditions"/>.
        /// </summary>
        public IEnumerable<LabelFilterConditionWrapper> LabelFilterConditions
        {
            get { return this._labelFilterConditions; }
        }

        private LabelFilterConditionWrapper _selectedLabelFilterCondition;
        /// <summary>
        /// See <see cref="ILabelConditionViewModel.SelectedLabelFilterCondition"/>.
        /// </summary>
        public LabelFilterConditionWrapper SelectedLabelFilterCondition
        {
            get
            {
                return this._selectedLabelFilterCondition;
            }
            set
            {
                if (this._selectedLabelFilterCondition != value)
                {
                    this._selectedLabelFilterCondition = value;

                    UpdateIsComplete();

                    this.OnPropertyChanged("SelectedLabelFilterCondition");
                }
            }
        }

        private string _value;
        /// <summary>
        /// See <see cref="ILabelConditionViewModel.Value"/>.
        /// </summary>
        public string Value
        {
            get
            {
                return this._value;
            }
            set
            {
                if (this._value != value)
                {
                    this._value = value;

                    UpdateIsComplete();

                    this.OnPropertyChanged("Value");
                }
            }
        }

        private bool _isComplete;
        /// <summary>
        /// See <see cref="ILabelConditionViewModel.IsComplete"/>.
        /// </summary>
        public bool IsComplete
        {
            get
            {
                return this._isComplete;
            }
            set
            {
                if (this._isComplete != value)
                {
                    this._isComplete = value;

                    this.OnPropertyChanged("IsComplete");
                }
            }
        }

        /// <summary>
        /// See <see cref="ILabelConditionViewModel.UpdateExpression()"/>.
        /// </summary>
        /// <returns></returns>
        public void UpdateExpression()
        {
            if (!this.IsComplete)
            {
                throw new Exception(SR.GetString("AF_UpdateIncompleteLabelVMException"));
            }

            LabelConditionExpression expr = (LabelConditionExpression)this.Expression;

            expr.Level = this.SelectedLevel;
            expr.Condition = this.SelectedLabelFilterCondition.Condition;
            expr.Values = new List<string> { this.Value };
        }

        /// <summary>
        /// See <see cref="ILabelConditionViewModel.Destroy()"/>.
        /// </summary>
        public void Destroy()
        {
        }

        #endregion // ILabelConditionViewModel

        #region Methods

        #region Private

        private void UpdateIsComplete()
        {
            this.IsComplete = 
                this._selectedLevel != null &&
                this._selectedLabelFilterCondition != null &&
                !string.IsNullOrWhiteSpace(this._value);
        }

        #endregion //Private

        #endregion // Methods
    }

    /// <summary>
    /// A base class for all llabel conditions wrappers that are used to display a condition in the UI.
    /// </summary>
    public abstract class LabelFilterConditionWrapper
    {
        /// <summary>
        /// Resolves a <see cref="LabelFilterCondition"/> into a <see cref="LabelFilterConditionWrapper"/> wrapper.
        /// </summary>
        /// <param name="condition">The label condition for which to create a wrapper.</param>
        /// <returns>A <see cref="LabelFilterConditionWrapper"/> wrapper for the specified condition.</returns>
        public static LabelFilterConditionWrapper Resolve(LabelFilterCondition condition)
        {
            switch (condition)
            {
                case LabelFilterCondition.Equals:
                    return new EqualsLabelFilterConditionWrapper();
                case LabelFilterCondition.DoesNotEqual:
                    return new DoesNotEqualLabelFilterConditionWrapper();
                case LabelFilterCondition.BeginsWith:
                    return new BeginsWithLabelFilterConditionWrapper();
                case LabelFilterCondition.DoesNotBeginWith:
                    return new DoesNotBeginWithLabelFilterConditionWrapper();
                case LabelFilterCondition.EndsWith:
                    return new EndsWithLabelFilterConditionWrapper();
                case LabelFilterCondition.DoesNotEndWith:
                    return new DoesNotEndWithLabelFilterConditionWrapper();
                case LabelFilterCondition.Contains:
                    return new ContainsLabelFilterConditionWrapper();
                case LabelFilterCondition.DoesNotContain:
                    return new DoesNotContainLabelFilterConditionWrapper();
                case LabelFilterCondition.GreaterThan:
                    return new GreaterThanLabelFilterConditionWrapper();
                case LabelFilterCondition.GreaterThanOrEqualTo:
                    return new GreaterThanOrEqualToLabelFilterConditionWrapper();
                case LabelFilterCondition.LessThan:
                    return new LessThanLabelFilterConditionWrapper();
                case LabelFilterCondition.LessThanOrEqualTo:
                    return new LessThanOrEqualToLabelFilterWrapper();
                case LabelFilterCondition.Between:
                    return new BetweenLabelFilterConditionWrapper();
                case LabelFilterCondition.NotBetween:
                    return new NotBetweenLabelFilterConditionWrapper();
                default:
                    return null;
            }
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
        /// Gets the label condition for the condition wrapper.
        /// </summary>
        public abstract LabelFilterCondition Condition { get; }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition"/> Equals condition.
    /// </summary>
    public class EqualsLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 1; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_Equals"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.Equals; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.DoesNotEqual"/> condition.
    /// </summary>
    public class DoesNotEqualLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 2; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_DoesNotEqual"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.DoesNotEqual; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.BeginsWith"/> condition.
    /// </summary>
    public class BeginsWithLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 3; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_BeginsWith"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.BeginsWith; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.DoesNotBeginWith"/> condition.
    /// </summary>
    public class DoesNotBeginWithLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 4; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_DoesNotBeginWith"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.DoesNotBeginWith; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.EndsWith"/> condition.
    /// </summary>
    public class EndsWithLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 5; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_EndsWith"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.EndsWith; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.DoesNotEndWith"/> condition.
    /// </summary>
    public class DoesNotEndWithLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 6; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_DoesNotEndWith"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.DoesNotEndWith; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.Contains"/> condition.
    /// </summary>
    public class ContainsLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 7; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_Contains"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.Contains; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.DoesNotContain"/> condition.
    /// </summary>
    public class DoesNotContainLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 8; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_DoesNotContain"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.DoesNotContain; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.GreaterThan"/> condition.
    /// </summary>
    public class GreaterThanLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 9; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_GreaterThan"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.GreaterThan; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.GreaterThanOrEqualTo"/> condition.
    /// </summary>
    public class GreaterThanOrEqualToLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 10; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_GreaterThanOrEqualTo"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.GreaterThanOrEqualTo; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.LessThan"/> condition.
    /// </summary>
    public class LessThanLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 11; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_LessThan"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.LessThan; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.LessThanOrEqualTo"/> condition.
    /// </summary>
    public class LessThanOrEqualToLabelFilterWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 12; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_LessThanOrEqualTo"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.LessThanOrEqualTo; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.Between"/> condition.
    /// </summary>
    public class BetweenLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 13; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_Between"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.Between; } }
    }

    /// <summary>
    /// A wrapper for the <see cref="LabelFilterCondition.NotBetween"/> condition.
    /// </summary>
    public class NotBetweenLabelFilterConditionWrapper : LabelFilterConditionWrapper
    {
        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Order"/>.
        /// </summary>
        public override int Order { get { return 14; } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.DisplayName"/>.
        /// </summary>
        public override string DisplayName { get { return SR.GetString("AF_NotBetween"); } }

        /// <summary>
        /// See <see cref="LabelFilterConditionWrapper.Condition"/>.
        /// </summary>
        public override LabelFilterCondition Condition { get { return LabelFilterCondition.NotBetween; } }
    }
}
