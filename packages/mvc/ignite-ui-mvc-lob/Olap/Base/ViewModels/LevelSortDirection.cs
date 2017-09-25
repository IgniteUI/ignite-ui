using System.ComponentModel;
using System.Runtime.CompilerServices;

namespace Infragistics.Olap
{
    /// <summary>
    /// Specifies the relation between a level and its default members sort direction.
    /// </summary>
#if TINYCLR
    [DontObfuscate]
#endif
    public class LevelSortDirection
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="LevelSortDirection"/> class.
        /// </summary>
        public LevelSortDirection()
        {
            this.SortBehavior = LevelSortBehavior.System;
        }

        /// <summary>
        /// Gets or sets the level's unique name.
        /// </summary>
        /// <value>
        /// The level unique name.
        /// </value>
        public string LevelUniqueName { get; set; }

        /// <summary>
        /// Gets or sets the default sort direction used for level.
        /// </summary>
        /// <value>
        /// The default sort direction.
        /// </value>
        public ListSortDirection SortDirection { get; set; }

        /// <summary>
        /// Gets or sets the sort behavior for a level.
        /// </summary>
        /// <value>
        /// The sort behavior.
        /// </value>
        public LevelSortBehavior SortBehavior { get; set; }
    }

    /// <summary>
    /// Specifies a sort behavior for a level members.
    /// </summary>
    public enum LevelSortBehavior
    {
        /// <summary>
        /// Level members are sorted in alphabetical order.
        /// </summary>
        Alphabetical,

        /// <summary>
        /// Level members order depends on the order they are ordered by underlying data provider.
        /// </summary>
        System
    }
}
