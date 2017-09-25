namespace Infragistics.Olap.Core
{
#if WINFORMS
    /// <summary>For Infragistics internal use.</summary>
    [System.ComponentModel.EditorBrowsable(System.ComponentModel.EditorBrowsableState.Never)]
    public
#else
    internal
#endif
 class TableViewSettings
    {
        //#if WINFORMS
        //        /// <summary>For Infragistics internal use.</summary>
        //        [System.ComponentModel.EditorBrowsable(System.ComponentModel.EditorBrowsableState.Advanced)]
        //#endif
        //        public TableViewSettings()
        //        {
        //        }

        /// <summary>
        /// Gets or sets a value indicating whether parent for columns is in front of its children.
        /// </summary>
        /// <value><c>true</c> if parent is in front of children; otherwise, <c>false</c>.</value>
        /// <remarks>
        /// If set to <c>true</c>, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If set to <c>false</c>, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// </remarks>
        public bool IsParentInFrontForColumns { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether parent for rows is in front of its children.
        /// </summary>
        /// <value><c>true</c> if parent is in front of children; otherwise, <c>false</c>.</value>
        /// <remarks>
        /// If set to <c>true</c>, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If set to <c>false</c>, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// </remarks>
        public bool IsParentInFrontForRows { get; set; }

        ///// <summary>
        ///// Gets the list of level default sort directions.
        ///// </summary>
        //public List<LevelSortDirection> LevelDefaultSortDirections { get; set; }

        ///// <summary>
        ///// Gets or sets the level default sort direction for levels not present in <see cref="LevelDefaultSortDirections"/> collection when <see cref="PreserveMembersOrder"/> is set to <c>false</c>.
        ///// </summary>
        ///// <value>
        ///// The default sort direction for levels whose sort direction is not explicily specified.
        ///// </value>
        //public ListSortDirection LevelFirstSortDirection { get; set; }

        ///// <summary>
        ///// Gets or sets a value indicating whether is preserved the data source order of members when there is no header sorting applied.
        ///// </summary>
        ///// <value>
        ///// <c>true</c> if the original members order is preserved; otherwise, <c>false</c>.
        ///// </value>
        //public bool PreserveMembersOrder { get; set; }

        //#if WINFORMS

        public RowHeaderLayout RowHeaderLayout
        {
            get;
            set;
        }
        //#else
        //        /// <summary>
        //        /// Gets or sets a value indicating wheter the row headers should be arranged for compact header layout – each hieararchy is in a single column.
        //        /// <value>
        //        /// <c>true</c> if the the headers should be arranged for compact layout; otherwise, <c>false</c>.
        //        /// </value>
        //        /// </summary>
        //        public bool CompactRowHeaders { get; set; }
        //#endif

        /// <summary>
        /// Gets or sets a value indicating wheter the column headers should be arranged for compact header layout – each hieararchy is in a single row.
        /// <value>
        /// <c>true</c> if the the headers should be arranged for compact layout; otherwise, <c>false</c>.
        /// </value>
        /// </summary>
        public bool CompactColumnHeaders { get; set; }
    }
}
