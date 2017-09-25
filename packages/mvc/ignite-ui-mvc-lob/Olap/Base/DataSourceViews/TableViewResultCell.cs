namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapTableViewResultCell")]
#endif

#if WINFORMS
    /// <summary>For Infragistics internal use.</summary>
    [System.ComponentModel.EditorBrowsable(System.ComponentModel.EditorBrowsableState.Never)]
    public
#else
    internal
#endif
    class TableViewResultCell
    {
        public object Value { get; set; }
        public string FormattedValue { get; set; }
        public int CellOrdinal { get; set; }
        public int ResultCellIndex { get; set; }

#if WINFORMS
        public System.Type DataType { get; set; }
#endif
    }
}
