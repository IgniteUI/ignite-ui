namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// Represents a member within a level.
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif

#if MVC
    internal class Member : ICoreOlapElement
#elif WINFORMS
    public class Member : ICoreOlapElement
#else
    internal class Member : ICoreOlapElement
#endif
    {
        public Member()
        {
            int? nullValue = null;
            this.Scope = nullValue;
        }

        #region Properties

        /// <summary>
        /// Gets or sets the name of the cube this instance belongs to.
        /// </summary>
        public string CubeName { get; set; }

        /// <summary>
        /// Gets or sets the unique name of the catalog this instance belongs to.
        /// </summary>
        public string CatalogName { get; set; }

        /// <summary>
        /// Gets the unique name of the dimension to which this instance belongs.
        /// </summary>
        public string DimensionUniqueName { get; set; }

        /// <summary>
        /// Gets the unique name of the hierarchy to which this instance belongs.
        /// </summary>
        public string HierarchyUniqueName { get; set; }

        /// <summary>
        /// Gets the unique name of the level to which this instance belongs.
        /// </summary>
        public string LevelUniqueName { get; set; }

        /// <summary>
        /// Gets the depth of the level to which this member belongs.
        /// </summary>
        public int LevelDepth { get; set; }

        /// <summary>
        /// Gets the name of the member.
        /// </summary>
        public string Name { get; set; }

        /// <summary>
        /// Gets the unique name of the member.
        /// </summary>
        public string UniqueName { get; set; }

        /// <summary>
        /// Gets or sets the type of the member.
        /// </summary>
        public MemberType MemberType { get; set; }

        /// <summary>
        /// Gets the caption of the member.
        /// </summary>
        public string Caption { get; set; }

        /// <summary>
        /// Gets the calculated child count. You CAN NOT rely on this property because this can be an estimate. 
        /// Providers should return exact number if possible.
        /// </summary>
        public int ChildrenCardinality { get; internal set; }

        /// <summary>
        /// Gets the distance of the member's parent from the root level of the hierarchy. 
        /// </summary>
        public int ParentLevel { get; set; }

        /// <summary>
        /// Gets the parent unique name of the member.
        /// </summary>
        public string ParentUniqueName { get; set; }

        /// <summary>
        /// Gets the description of the member.
        /// </summary>
        public string Description { get; set; }

        /// <summary>
        /// Gets the scope of this member. This is <c>null</c> for non-calculated members.
        /// </summary>
        public int? Scope { get; set; }
        
        #endregion
    }
}
