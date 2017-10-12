namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// Represents a level within a hierarchy
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal class Level : ICoreOlapElement
#elif WINFORMS
    public class Level : ICoreOlapElement
#else
    internal class Level : ICoreOlapElement
#endif
    {
        #region Properties
        
        /// <summary>
        /// Gets the name of the level.
        /// </summary>
        /// <value>The name of the level.</value>
        public string Name { get; set; }

        /// <summary>
        /// Gets the caption of the level.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption { get; set; }

        /// <summary>
        /// Gets the unique name of the level.
        /// </summary>
        /// <value>The unique name of the level.</value>
        public string UniqueName { get; set; }

        /// <summary>
        /// Gets the description of the level.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; set; }

        /// <summary>
        /// Gets the distance of the level from the root of the level. Root level is zero (0)
        /// </summary>
        /// <value>The depth.</value>
        public int Depth { get; set; }

        /// <summary>
        /// Gets the hierarchy that contains the level.
        /// </summary>
        /// <value>The parent hierarchy.</value>
        public string HierarchyUniqueName { get; set; }

        /// <summary>
        /// Gets the dimension that contains the level.
        /// </summary>
        /// <value>The parent hierarchy.</value>
        public string DimensionUniqueName { get; set; }

        /// <summary>
        /// Gets or sets the count of all members in the level.
        /// </summary>
        /// <value>The members count.</value>
        public int MembersCount { get; set; }

        /// <summary>
        /// Gets or sets a value that defines how the level was sourced.
        /// </summary>
        /// <value>The level origin.</value>
        public int LevelOrigin { get; set; }

        /// <summary>
        /// Gets or sets the ID of the attribute that the level is sorted on.
        /// </summary>
        /// <value>The ID of the attribute that the level is sorted on.</value>
        public string LevelOrderingProperty { get; set; }

        #endregion Properties
    }
}
