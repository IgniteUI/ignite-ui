namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapTableViewHeaderCell")]
#endif

#if WINFORMS
    /// <summary>For Infragistics internal use.</summary>
    [System.ComponentModel.EditorBrowsable(System.ComponentModel.EditorBrowsableState.Never)]
    public
#else
    internal
#endif
    class TableViewHeaderCell
    {

#if WINFORMS
        /// <summary>For Infragistics internal use.</summary>
        [System.ComponentModel.EditorBrowsable(System.ComponentModel.EditorBrowsableState.Never)]
#endif
        public TableViewHeaderCell()
        {
            this.ColumnSpan = 1;
            this.RowSpan = 1;
        }

        public string Id { get; set; }
        public string Caption { get; set; }
        public bool IsExpanded { get; set; }
        public bool IsExpandable { get; set; }
        public int RowIndex { get; set; }
        public int RowSpan { get; set; }
        public int ColumnIndex { get; set; }
        public int ColumnSpan { get; set; }
        public string AxisName { get; set; }
        public int TupleIndex { get; set; }
        public int MemberIndex { get; set; }
        public int LevelNumber { get; set; }
        public int HierarchyNumber { get; set; }

#if DEBUG
        /// <summary>
        /// Only applicable for compact view row headers. Returns the number of
        /// headers spanned by this one, including itself.
        /// </summary>
#endif
        public int HeaderSpan{ get; set; }

#if DEBUG
        /// <summary>
        /// Only applicable for compact view row headers. Returns the origin
        /// of the top of this header, expressed in virtual grid units
        /// </summary>
#endif
        public int RowOrigin{ get; set; }

        public override string ToString()
        {
            return this.Caption;
        }
    }
}
