using System.Collections.Generic;
using System.Collections.ObjectModel;
namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents a level within a hierarchy
    /// </summary>
    public class Level : ILevel
    {
        #region Members

        //private readonly List<IMember> _members = new List<IMember>();
        private readonly ObservableCollection<IMember> _members = new ObservableCollection<IMember>();
        private Dictionary<string, IMember> _memberNames;
        private bool _isLoaded;
        #endregion // Members

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Level"/> class.
        /// </summary>
        /// <param name="name">The name of the level.</param>
        /// <param name="caption">The caption of the level.</param>
        /// <param name="uniqueName">The unique name of the level.</param>
        /// <param name="description">The description.</param>
        /// <param name="depth">The distance of the level from the root of the level. Root level is zero (0)</param>
        /// <param name="parentHierarchy">The parent hierarchy.</param>
        public Level(string name, string caption, string uniqueName, string description, int depth, IHierarchy parentHierarchy)
        {
            this.Name = name;
            this.Caption = caption;
            this.UniqueName = uniqueName;
            this.Description = description;
            this.Depth = depth;
            this.ParentHierarchy = parentHierarchy;
            this.Members = new OlapElementCollection<IMember>(this._members);
            this._memberNames = new Dictionary<string, IMember>();
            //this.IsLoaded = false;

            // TK - jquery
            _members.CollectionChanged += (s, e) =>
                {
                    switch (e.Action)
                    {
                        case System.Collections.Specialized.NotifyCollectionChangedAction.Add:
                            foreach (IMember item in e.NewItems)
                            {
                                this._memberNames.Add(item.UniqueName, item);
                            }

                            break;
                        case System.Collections.Specialized.NotifyCollectionChangedAction.Remove:
                            foreach (IMember item in e.OldItems)
                            {
                                this._memberNames.Remove(item.UniqueName);
                            }

                            break;

                        case System.Collections.Specialized.NotifyCollectionChangedAction.Replace:

                            break;
                        case System.Collections.Specialized.NotifyCollectionChangedAction.Reset:
                            this._memberNames.Clear();
                            break;
                    }
                };            
        }

        #endregion // Constructor

        #region Properties

        #region Implementation of ILevel

        /// <summary>
        /// Gets the name of the level.
        /// </summary>
        /// <value>The name of the level.</value>
        public string Name { get; private set; }

        /// <summary>
        /// Gets the caption of the level.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption { get; private set; }

        /// <summary>
        /// Gets the unique name of the level.
        /// </summary>
        /// <value>The unique name of the level.</value>
        public string UniqueName { get; private set; }

        /// <summary>
        /// Gets the description of the level.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; private set; }

        /// <summary>
        /// Gets the distance of the level from the root of the level. Root level is zero (0)
        /// </summary>
        /// <value>The depth.</value>
        public int Depth { get; private set; }

        /// <summary>
        /// Gets the hierarchy that contains the level.
        /// </summary>
        /// <value>The parent hierarchy.</value>
        public IHierarchy ParentHierarchy { get; private set; }

        /// <summary>
        /// Gets a ReadOnlyCollection with the members within the level.
        /// </summary>
        /// <value>Members within the level.</value>
        public OlapElementCollection<IMember> Members { get; private set; }

        #endregion // Implementation of ILevel

        /// <summary>
        /// Gets or sets the count of all members in the level.
        /// </summary>
        /// <value>The members count.</value>
        public int MembersCount
        {
            get; protected internal set;
        }

        /// <summary>
        /// Gets a value indicating whether all members of this instance are loaded.
        /// </summary>
        /// <value><c>true</c> if all members are loaded; otherwise, <c>false</c>.</value>
        public bool IsLoaded
        {
            get
            {
                return this._isLoaded || 
                    this.MembersCount == this.MembersCollection.Count;
            }

            protected internal set { this._isLoaded = value; }
        }

        #region Internal

        internal ObservableCollection<IMember> MembersCollection
        {
            get { return this._members; }
        }

        #endregion // Internal

        #endregion Properties
        
        internal void AddMember(IMember member)
        {
            lock (this.MembersCollection)
            {
                if (this._memberNames.ContainsKey(member.UniqueName))
                {
                    return;
                }

                this.MembersCollection.Add(member);
            }
        }

        /// <summary>
        /// Gets the member associated with the specified name.
        /// </summary>
        /// <param name="memberName">The member unique name.</param>
        /// <param name="member">The member.</param>
        /// <returns></returns>
        public bool TryGetMember(string memberName, out IMember member)
        {
            return this._memberNames.TryGetValue(memberName, out member);
        }
    }
}
