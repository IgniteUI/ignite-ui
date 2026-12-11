namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// Represents a hierarchy within a dimension
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal class Hierarchy : ICoreOlapElement
#elif WINFORMS
    public class Hierarchy : ICoreOlapElement
#else
    internal class Hierarchy : ICoreOlapElement
#endif
    {

#if WINFORMS
        internal Hierarchy(){}
#endif        
        #region Properties
        
        /// <summary>
        /// Gets the name of the hierarchy.
        /// </summary>
        /// <value>The name of the hierarchy.</value>
        public string Name { get; set; }

        /// <summary>
        /// Gets the unique name of the hierarchy.
        /// </summary>
        /// <value>The unique name of the hierarchy.</value>
        public string UniqueName { get; set; }

        /// <summary>
        /// Gets the default hierarchy of the dimension.
        /// </summary>
        /// <value>The default hierarchy of the dimension.</value>
        public string DefaultHierarchy { get; set; }

        /// <summary>
        /// Gets the caption of the hierarchy.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption { get; set; }

        /// <summary>
        /// Gets the description of the hierarchy.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; set; }

        /// <summary>
        /// Gets the unique name of the default member for the Hierarchy
        /// </summary>
        /// <value>The unique name of the default member for the Hierarchy.</value>
        public string DefaultMember { get; set; }

        /// <summary>
        /// Gets the "All" member of this hierarchy.
        /// </summary>
        /// <value>The "All" member.</value>
        public string AllMember { get; set; }

        /// <summary>
        /// Gets the dimension that contains the hierarchy.
        /// </summary>
        /// <value>The parent dimension.</value>
        public string DimensionUniqueName { get; set; }
        
		/// <summary>
		/// Gets the source of the hierarchy.
		/// </summary>
		public HierarchyOrigin HierarchyOrigin { get; set; }

        /// <summary>
        /// Gets or sets the hierarchy display folder.
        /// </summary>
        public string HierarchyDisplayFolder { get; set; }

        #region SortKeyCallback (WINFORMS-specific)
        //  TFS190496
        //
        //  Needed to be able to call back into something that has
        //  an awareness of the data type associated with an axis member
        //  so we can properly handle sorting.
        //
#if WINFORMS
        internal System.Func<Member, string, object> SortKeyCallback
        {
            get; set;
        }
#endif
        #endregion SortKeyCallback

        #endregion Properties
    }
}

