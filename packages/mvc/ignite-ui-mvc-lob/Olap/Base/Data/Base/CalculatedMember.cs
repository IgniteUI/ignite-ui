using System.ComponentModel;

namespace Infragistics.Olap.Data.Base
{
    public class CalculatedMember : CalculatedOlapElement
    {
        private string _uniqueName;

        /// <summary>
        /// Initializes a new instance of the <see cref="CalculatedMember"/> class.
        /// </summary>
        /// <param name="parent">The parent of this calculated member. That is the <see cref="IDimension"/> or <see cref="IHierarchy"/> which this member is associated with.</param>
        /// <param name="memberName">Name of the member.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="expression">The expression.</param>
        public CalculatedMember(IOlapElement parent, string memberName, string caption, string expression) :
            base(memberName, caption, expression)
        {
            this.Parent = parent;
            this._uniqueName = string.Format("{0}.[{1}]", parent.UniqueName, memberName);            
        }

        public override string UniqueName
        {
            get
            {
                return this._uniqueName;
            }
        }

        public IOlapElement Parent
        {
            get; private set;
        }
    }

    public class CalculatedMeasure : CalculatedOlapElement
    {
        private string _uniqueName;

        /// <summary>
        /// Initializes a new instance of the <see cref="CalculatedMeasure"/> class.
        /// </summary>
        /// <param name="memberName">Name of the member.</param>
        /// <param name="parentUniqueName">Name of the parent unique.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="expression">The expression.</param>
        public CalculatedMeasure(string memberName, string parentUniqueName, string caption, string expression) :
            base(memberName, caption, expression)
        {
            this._uniqueName = string.Format("{0}.[{1}]", parentUniqueName, memberName);            
        }

        public override string UniqueName
        {
            get { return this._uniqueName; }
        }
    }

    public abstract class CalculatedOlapElement : ICalculatedOlapElement, INotifyPropertyChanged
    {
        // private string _expressionOriginalValue;
        private string _expression;

        /// <summary>
        /// Initializes a new instance of the <see cref="CalculatedOlapElement"/> class.
        /// </summary>
        /// <param name="memberName">The name.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="expression">The expression this member represents.</param>
        public CalculatedOlapElement(string memberName, string caption, string expression)
        {
            this.Name = memberName;
            this.Caption = caption;

            this.Expression = expression;
        }

        /// <summary>
        /// Occurs when a property value changes.
        /// </summary>
        public event PropertyChangedEventHandler PropertyChanged;

        public abstract string UniqueName
        {
            get; 
        }

        public int SolveOrder
        {
            get; 
            set;
        }

        public string FormatString
        {
            get; 
            set;
        }

        public string Name
        {
            get;
            private set;
        }

        public string Caption
        {
            get;
            private set;
        }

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

        protected virtual void OnPropertyChanged(string propertyName)
        {
            if (this.PropertyChanged != null)
            {
                this.PropertyChanged(this, new PropertyChangedEventArgs(propertyName));
            }
        }
    }
}
