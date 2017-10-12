using System;

namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// The Cube class represents an OLAP cube that holds a multi dimensional representation of a flat data set.
    /// A cube is analogous to a table in a relational database. Where a table in a relational database has two dimensions, a cube can have any number of dimensions. In its simplest form, the dimensions of a cube correspond to a field of the flat data set.
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal class Cube : ICoreOlapElement
#elif WINFORMS
    public class Cube : ICoreOlapElement
#else
    internal class Cube : ICoreOlapElement
#endif
    {
        #region Properties
        
        /// <summary>
        /// Gets the name of the catalog this cube belongs to.
        /// </summary>
        public string CatalogName { get; set; }

        /// <summary>
        /// Gets the name of the cube.
        /// </summary>
        /// <value>The name of the Cube.</value>
        public string Name { get; set; }

        /// <summary>
        /// Gets the type of the cube.
        /// </summary>
        /// <value>The type of the cube.</value>
        public CubeType CubeType { get; set; }

        /// <summary>
        /// Gets the caption of the cube.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption { get; set; }        
        
        /// <summary>
        /// Gets the date and time on which the <see cref="Cube"/> was last processed.
        /// </summary>
        /// <value>The date and time on which the <see cref="Cube"/> was last processed.</value>
        public DateTime LastProcessed { get; set; }

        /// <summary>
        /// Gets the date and time on which the <see cref="Cube"/> was last updated.
        /// </summary>
        /// <value>The date and time on which the <see cref="Cube"/> was last updated.</value>
        public DateTime LastUpdated { get; set; }

        /// <summary>
        /// Gets the description of the cube.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; set; }

        /// <summary>
        /// Gets the unique name of the cube.
        /// </summary>
        /// <remarks>
        /// The OLAP cube has not unique name but for the purpose of completenes it implements one and returns its name.
        /// </remarks>
        /// <value>The unique name of the cube.</value>
        string ICoreOlapElement.UniqueName
        {
            get
            {
                return this.Name;
            }
            set
            {
                this.Name = value;
            }
        }
        #endregion // Properties
    }
}
