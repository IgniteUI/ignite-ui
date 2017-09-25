using System.ComponentModel;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{ 
    /// <summary>
    /// Base implementation of view model with calculated members support. 
    /// </summary>
    public abstract class CalculatedItemViewModel : ICoreCalculatedElement, ICalculatedItemViewModel, ICalculatedOlapElement, INotifyPropertyChanged
    {
        private string _expression;
        private string _originalExpression;

        private string _originalCaption;
        private string _caption;

        /// <summary>
        /// Initializes a new instance of the <see cref="CalculatedItemViewModel"/> class.
        /// </summary>
        /// <param name="memberName">The name of the member used as part of its unique name.</param>
        /// <param name="caption">The caption of calculated element.</param>
        /// <param name="expression">The MDX expression this member evaluates.</param>
        protected CalculatedItemViewModel(string memberName, string caption, string expression) :
            this(memberName, caption, expression, false)
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="CalculatedItemViewModel"/> class.
        /// </summary>
        /// <param name="memberName">The name of the member used as part of its unique name.</param>
        /// <param name="caption">The caption of calculated element.</param>
        /// <param name="expression">The MDX expression this member evaluates.</param>
        /// <param name="isReadOnly">if set to <c>true</c> once created the values of this instance cannot be modified.</param>
        protected CalculatedItemViewModel(string memberName, string caption, string expression, bool isReadOnly)
        {
            this.IsReadOnly = isReadOnly;
            this.Name = memberName;
            this._expression = expression;
            this._originalExpression = expression;
            this._caption = caption;
            this._originalCaption = caption;
        }

        /// <summary>
        /// Occurs when a property value changes.
        /// </summary>
        public event PropertyChangedEventHandler PropertyChanged;

        /// <summary>
        /// Gets or sets a value indicating whether the value of <see cref="Expression"/> property can be modified.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if <see cref="Expression"/> is read only; otherwise, <c>false</c>.
        /// </value>
        public bool IsReadOnly
        {
            get; protected set;
        }

        /// <summary>
        /// Gets the unique name of the element.
        /// </summary>
        /// <value>The unique name of the element.</value>
        public abstract string UniqueName
        {
            get;
        }

        /// <summary>
        /// Gets or sets the order in which calculated member is evaluated if there is an intersection between multiple calcualted mambers.
        /// </summary>
        /// <value>The solve order.</value>
        public int SolveOrder
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets a Microsoft Office style format string used by client application.
        /// </summary>
        /// <value></value>
        public string FormatString
        {
            get;
            set;
        }

        /// <summary>
        /// Gets the name of the element.
        /// </summary>
        /// <value>The name of the element.</value>
        public string Name
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets or sets the MDX expression which this element evaluates.
        /// </summary>
        /// <value></value>
        public string Expression
        {
            get
            {
                return this._expression;
            }

            set
            {
                if (this._expression != value)
                {
                    this._expression = value;
                    this.OnPropertyChanged("Expression");
                }
            }
        }

        /// <summary>
        /// Gets or sets the string representation for the item.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption
        {
            get
            {
                return this._caption;
            }

            set
            {
                if (this._caption != value)
                {
                    this._caption = value;
                    this.OnPropertyChanged("Caption");
                }
            }
        }

        /// <summary>
        /// Gets a value indicating whether this instance has uncommited changes.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance has any uncommited changes; otherwise, <c>false</c>.
        /// </value>
        public bool HasPendingChanges
        {
            get
            {
                return this._originalCaption != this.Caption ||
                    this._originalExpression != this.Expression;
            }
        }

        /// <summary>
        /// Gets the <see cref="ICalculatedOlapElement"/> instance.
        /// </summary>
        /// <value></value>
        public ICalculatedOlapElement Member
        {
            get
            {
                return this;
            }
        }

        /// <summary>
        /// Gets an instance of object which uniquely identifies this instance.
        /// </summary>
        /// <value></value>
        public abstract object CompareKey { get; }

        /// <summary>
        /// Compares the current instance with another object of the same type and returns an integer that indicates whether the current instance precedes, follows, or occurs in the same position in the sort order as the other object.
        /// </summary>
        /// <param name="obj">An object to compare with this instance.</param>
        /// <returns>
        /// A 32-bit signed integer that indicates the relative order of the objects being compared. The return value has these meanings: Value Meaning Less than zero This instance is less than <paramref name="obj"/>. Zero This instance is equal to <paramref name="obj"/>. Greater than zero This instance is greater than <paramref name="obj"/>.
        /// </returns>
        /// <exception cref="T:System.ArgumentException">
        /// <paramref name="obj"/> is not the same type as this instance. </exception>
        public virtual int CompareTo(object obj)
        {
            IAreaItemViewModel comparedInstance = obj as IAreaItemViewModel;
            if (comparedInstance != null && comparedInstance.CompareKey != null &&
                comparedInstance.CompareKey.Equals(this.CompareKey))
            {
                return 0;
            }

            return -1;
        }

        /// <summary>
        /// Called in order to rollback the pending changes.
        /// </summary>
        public virtual void RollbackChanges()
        {
            this.Caption = this._originalCaption;
            this.Expression = this._originalExpression;
        }

        /// <summary>
        /// Called in order to commit the pending changes.
        /// </summary>
        public virtual void CommitChanges()
        {
            this._originalCaption = this.Caption;
            this._originalExpression = this.Expression;
        }

        /// <summary>
        /// Called when property value changes.
        /// </summary>
        /// <param name="propertyName">Name of the property.</param>
        protected virtual void OnPropertyChanged(string propertyName)
        {
            if (this.PropertyChanged != null)
            {
                this.PropertyChanged(this, new PropertyChangedEventArgs(propertyName));
            }
        }
    }

    /// <summary>
    /// Represents query-scoped calculated member defined using WITH keyword. 
    /// </summary>
    public class CalculatedMemberViewModel : CalculatedItemViewModel
    {
        private string _uniqueName;

        /// <summary>
        /// Initializes a new instance of the <see cref="CalculatedMemberViewModel"/> class.
        /// </summary>
        /// <param name="parent">The parent of this calculated member. That is the <see cref="IDimension"/> or <see cref="IHierarchy"/> which this member is associated with.</param>
        /// <param name="memberName">The name of the member used as part of its unique name.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="expression">The MDX expression this member evaluates.</param>
        public CalculatedMemberViewModel(IOlapElement parent, string memberName, string caption, string expression) :
            this(parent, memberName, caption, expression, false)
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="CalculatedMemberViewModel"/> class.
        /// </summary>
        /// <param name="parent">The parent of this calculated member. That is the <see cref="IDimension"/> or <see cref="IHierarchy"/> which this member is associated with.</param>
        /// <param name="memberName">The name of the member used as part of its unique name.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="expression">The MDX expression this member evaluates.</param>
        /// <param name="isReadOnly">if set to <c>true</c> once created the values of this instance cannot be modified.</param>
        public CalculatedMemberViewModel(IOlapElement parent, string memberName, string caption, string expression, bool isReadOnly) :
            base(memberName, caption, expression, isReadOnly)
        {
            this.Parent = parent;
            this._uniqueName = string.Format("{0}.[{1}]", parent.UniqueName, memberName);
        }


        /// <summary>
        /// Gets the unique name of the element.
        /// </summary>
        /// <value>
        /// The unique name of the element.
        /// </value>
        public override string UniqueName
        {
            get
            {
                return this._uniqueName;
            }
        }

        /// <summary>
        /// Gets the source <see cref="IOlapElement"/> this instance is created on.
        /// That could be a <see cref="IDimension"/> or an <see cref="IHierarchy"/> which this member is associated with.
        /// </summary>
        public IOlapElement Parent
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets an instance of object which uniquely identifies this instance.
        /// </summary>
        public override object CompareKey
        {
            get { return this.Parent; }
        }
    }

    /// <summary>
    /// Represents query-scoped calculated measure defined using WITH keyword. 
    /// </summary>
    public class CalculatedMeasureViewModel : CalculatedItemViewModel, IMeasureViewModel, IMeasure
    {
        private string _uniqueName;

        /// <summary>
        /// Initializes a new instance of the <see cref="CalculatedMeasureViewModel"/> class.
        /// </summary>
        /// <param name="memberName">The name of the member used as part of its unique name.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="expression">The MDX expression this member evaluates.</param>
        public CalculatedMeasureViewModel(string memberName, string caption, string expression) :
            this(memberName, caption, expression, false)
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="CalculatedMeasureViewModel"/> class.
        /// </summary>
        /// <param name="memberName">The name of the member used as part of its unique name.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="expression">The MDX expression this member evaluates.</param>
        /// <param name="isReadOnly">if set to <c>true</c> once created the values of this instance cannot be modified.</param>
        /// <param name="parentUniqueName">The unique name of parent measures dimension.</param>
        public CalculatedMeasureViewModel(string memberName, string caption, string expression, bool isReadOnly, string parentUniqueName = "[Measures]") :
            base(memberName, caption, expression, isReadOnly)
        {
            this._uniqueName = string.Format("{0}.[{1}]", parentUniqueName, memberName);           
        }

        /// <summary>
        /// Gets the unique name of the element.
        /// </summary>
        /// <value>
        /// The unique name of the element.
        /// </value>
        public override string UniqueName
        {
            get { return this._uniqueName; }
        }

        /// <summary>
        /// Gets the model provider which is responsible for providing the data.
        /// </summary>
        public IDataProvider DataProvider
        {
            get { throw new System.NotImplementedException(); }
        }

        /// <summary>
        /// Gets the measure which will be used in the view model.
        /// </summary>
        public IMeasure Measure
        {
            get
            {
                return this;
            }
        }

        /// <summary>
        /// A view model for the measure filtering dialog.
        /// </summary>
        public IFilterableMeasureViewModel FilterableMeasureViewModel
        {
            get { throw new System.NotImplementedException(); }
        }

        /// <summary>
        /// Gets the view model this instance is connected to.
        /// </summary>
        public IOlapViewModel ViewModel
        {
            get { throw new System.NotImplementedException(); }
        }

        /// <summary>
        /// Gets an instance of object which uniquely identifies this instance.
        /// </summary>
        public override object CompareKey
        {
            get { return this.Measure; }
        }

        /// <summary>
        /// Gets the description of the measure.
        /// </summary>
        public string Description
        {
            get { throw new System.NotImplementedException(); }
        }

        /// <summary>
        /// Gets the name of the measue group this instance belongs to.
        /// </summary>
        public string GroupName
        {
            get { throw new System.NotImplementedException(); }
        }

        /// <summary>
        /// Gets or sets the <see cref="AggregatorType"/> that identifies how a measure was derived.
        /// </summary>
        public AggregatorType AggregatorType
        {
            get; set;
        }
    }
}
