namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapTableViewTreeHeaderCell")]
#endif


    internal class TableViewTreeHeaderCell : TableViewHeaderCell
    {

#if WINFORMS
        /// <summary>For Infragistics internal use.</summary>
        [System.ComponentModel.EditorBrowsable(System.ComponentModel.EditorBrowsableState.Never)]
#endif
        public TableViewTreeHeaderCell()
        {
            this.ParentMemberLevelNumber = -1;
        }
        
        public double Indent { get; set; }
        public int ParentMemberLevelNumber { get; set; }
        public bool IsItemExpanded { get; set; }
        public bool IsItemExpandable { get; set; }
    }
}
