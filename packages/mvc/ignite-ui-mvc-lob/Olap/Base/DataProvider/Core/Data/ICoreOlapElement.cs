namespace Infragistics.Olap.Core.Data
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal interface ICoreOlapElement
#elif WINFORMS
    /// <summary>
    /// Encapsulates the core functionality of an OLAP element.
    /// </summary>
    public interface ICoreOlapElement
#else
    internal interface ICoreOlapElement
#endif
    {
        /// <summary>
        /// Gets the name of the olap element.
        /// </summary>
        /// <value>The name of the olap element.</value>
        string Name { get; set; }

        /// <summary>
        /// Gets the unique name of the olap element.
        /// </summary>
        /// <value>The unique name of the olap element.</value>
        string UniqueName { get; set; }

        /// <summary>
        /// Gets the caption of the olap element.
        /// </summary>
        /// <value>The caption.</value>
        string Caption { get; set; }       

    }
}
