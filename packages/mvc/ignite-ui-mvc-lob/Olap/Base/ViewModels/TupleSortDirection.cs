using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Runtime.CompilerServices;

namespace Infragistics.Olap
{
    /// <summary>
    /// Specifies the relation between a tuple and its default members sort direction.
    /// </summary>
#if TINYCLR
    [DontObfuscate]
#endif
    public class TupleSortDirection
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="TupleSortDirection"/> class.
        /// </summary>
        public TupleSortDirection()
        {
        }

        /// <summary>
        /// Gets or set the index of the tuple to be sorted.
        /// </summary>
        public int TupleIndex { get; set; }

        /// <summary>
        /// Gets or sets an array of the tuples' member names.
        /// </summary>
        public string[] MemberNames { get; set; }

        /// <summary>
        /// Gets or sets the default sort direction used for level.
        /// </summary>
        /// <value>
        /// The default sort direction.
        /// </value>
        public ListSortDirection SortDirection { get; set; }

        /// <summary>
        /// Gets or sets a custom comparer for the sorting.
        /// </summary>
#if TINYCLR
        public Func<object, object, int> Comparer { get; set; }
#else
        public IComparer<object> Comparer { get; set; }
#endif
    }
}
