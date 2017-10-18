namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// Represents the catalog metadata.
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal class Catalog : ICoreOlapElement
#elif WINFORMS
    public class Catalog : ICoreOlapElement
#else
    internal class Catalog : ICoreOlapElement
#endif
    {
        /// <summary>
        /// Gets the name of the catalog.
        /// </summary>
        /// <value>The name of the catalog.</value>
        public string Name { get; set; }

        /// <summary>
        /// Gets the unique name of the catalog.
        /// </summary>
        /// <value>The unique name of the catalog.</value>
        public string UniqueName { get; set; }

        /// <summary>
        /// Gets the caption of the catalog.
        /// </summary>
        /// <value>The caption of the catalog.</value>
        public string Caption { get; set; }

        /// <summary>
        /// Gets the description of the catalog.
        /// </summary>
        /// <value>The description of the catalog.</value>
        public string Description { get; set; }
    }
}
