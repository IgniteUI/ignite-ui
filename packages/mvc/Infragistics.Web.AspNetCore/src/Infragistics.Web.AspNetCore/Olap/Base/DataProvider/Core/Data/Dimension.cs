namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// Represents a dimension within a cube
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal class Dimension : ICoreOlapElement
#elif WINFORMS
    public class Dimension : ICoreOlapElement
#else
    internal class Dimension : ICoreOlapElement
#endif
    {
        #region Properties
        /// <summary>
        /// Gets the name of the dimension.
        /// </summary>
        /// <value>The name of the dimension.</value>
        public string Name { get; set; }

        /// <summary>
        /// Gets the unique name of the dimension.
        /// </summary>
        /// <value>The unique name of the dimension.</value>
        public string UniqueName { get; set; }

        /// <summary>
        /// Gets the caption of the dimension.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption { get; set; }

        /// <summary>
        /// Gets the type of the dimension.
        /// </summary>
        /// <value>The type of the dimension.</value>
        public DimensionType DimensionType { get; internal set; }

        /// <summary>
        /// Gets the description of the dimension.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; set; }

        /// <summary>
        /// Gets or sets the default hierarchy from the dimension.
        /// </summary>
        /// <value>
        /// The default hierarchy.
        /// </value>
        public string DefaultHierarchy { get; set; }
        
        #endregion // Properties
    }

    internal class KpiDimension : ICoreOlapElement
    {
        public string Name { get; set; }

        public string UniqueName { get; set; }

        public string Caption { get; set; }
    }
}
