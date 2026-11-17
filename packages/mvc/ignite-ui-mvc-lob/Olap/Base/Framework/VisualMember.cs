using System.Collections.Generic;
using System.Collections.ObjectModel;

namespace Infragistics.Olap
{
    internal interface ICoreOlapElement
    {
        /// <summary>
        /// Gets the name of the element.
        /// </summary>
        /// <value>The name of the element.</value>
        string Name { get; }

        /// <summary>
        /// Gets the unique name of the element.
        /// </summary>
        /// <value>The unique name of the element.</value>
        string UniqueName { get; }

        /// <summary>
        /// Gets the caption of the element.
        /// </summary>
        /// <value>The caption of the element.</value>
        string Caption { get; }
    }

    internal interface ICoreMember : ICoreOlapElement
    {
        string HierarchyUniqueName { get; }
        int LevelDepth { get; }
        bool IsExpanded { get; }
        bool? IsSelected { get; }
        IEnumerable<ICoreMember> GetChildren();
    }

    internal interface ICoreCalculatedElement : ICoreOlapElement
    {
        string Expression { get; }
    }

    internal class VisualMember
    {
        #region Members

        private ReadOnlyCollection<VisualMember> _childrenMembers;
        private ReadOnlyCollection<VisualMember> _hierarchyRoots;

        private IList<VisualMember> _childrenMembersList;
        private IList<VisualMember> _hierarchyRootsList;

        private bool _isLoaded;
        #endregion // Members

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="VisualMember"/> class.
        /// </summary>
        public VisualMember()
        {
            this._childrenMembersList = new List<VisualMember>();
            this._childrenMembers = new ReadOnlyCollection<VisualMember>(this._childrenMembersList);

            this._hierarchyRootsList = new List<VisualMember>();
            this._hierarchyRoots = new ReadOnlyCollection<VisualMember>(this._hierarchyRootsList);
        }

        #endregion // Contructor

        #region Properties

        /// <summary>
        /// Gets or sets the name of this <see cref="VisualMember"/>.
        /// </summary>
        public string Name
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets a value indicating whether the <see cref="Children"/> of this instance are loaded.
        /// </summary>
        public bool IsLoaded
        {
            get
            {
                return this._isLoaded;
            }

            set
            {
                if (value)
                {
                    this._isLoaded = true;
                }
            }
        }

        /// <summary>
        /// Gets or sets the instance of the olap object which this instance is registered for.
        /// </summary>
        public ICoreOlapElement RegisterKey { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is expanded.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is expanded; otherwise, <c>false</c>.
        /// </value>
        public bool IsExpanded { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is visible.
        /// </summary>
        public bool IsSelected { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is hierarchy root.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is hierarchy root; otherwise, <c>false</c>.
        /// </value>
        public bool IsHierarchyRoot { get; set; }

        /// <summary>
        /// Gets the collection of children of this <see cref="VisualMember"/>.
        /// </summary>
        public ReadOnlyCollection<VisualMember> Children
        {
            get
            {
                return this._childrenMembers;
            }
        }

        /// <summary>
        /// Gets the collection of children of this <see cref="VisualMember"/>.
        /// </summary>
        public ReadOnlyCollection<VisualMember> HierarchyRoots
        {
            get
            {
                return this._hierarchyRoots;
            }
        }

        /// <summary>
        /// Gets the parent visual member.
        /// </summary>
        public VisualMember Parent
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets or sets the hierarchy root of this instance.
        /// </summary>
        public VisualMember HierarchyRoot
        {
            get;
            set;
        }

        #endregion // Properties

        #region Methods

        #region Public Methods
        /// <summary>
        /// Adds the child.
        /// </summary>
        /// <param name="child">The child.</param>
        /// <param name="ishierarchyRoot">Determines if this child reppresents an hierarchy item.</param>
        public void AddChild(VisualMember child, bool ishierarchyRoot)
        {
            child.Parent = this;

            if (ishierarchyRoot)
            {
                this._hierarchyRootsList.Add(child);
            }
            else
            {
                this._childrenMembersList.Add(child);
            }
        }

        /// <summary>
        /// Returns a <see cref="System.String"/> that represents this instance.
        /// </summary>
        /// <returns>
        /// A <see cref="System.String"/> that represents this instance.
        /// </returns>
        public override string ToString()
        {
            return this.Name;
        }

        #endregion // Public Methods

        #endregion // Methods
    }
}