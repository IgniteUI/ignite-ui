namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// Represents a measure group within a cube.
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal class MeasureGroup : ICoreOlapElement
#elif WINFORMS
    public class MeasureGroup : ICoreOlapElement
#else
    internal class MeasureGroup : ICoreOlapElement
#endif
    {
        #region Properties
        /// <summary>
		/// Gets the description of the measure group.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; set; }
        
		/// <summary>
		/// Gets the name of the measure group.
		/// </summary>
		/// <value>The name of the measure group.</value>
		public string Name { get; set; }        

		/// <summary>
		/// Gets the caption of the measure group.
		/// </summary>
		/// <value>The caption.</value>
		public string Caption { get; set; }

        /// <summary>
        /// Gets or sets the name of the cube this instance belongs to.
        /// </summary>
        public string CubeName { get; set; }

        /// <summary>
        /// Gets or sets the name of the catalog this instance belongs to.
        /// </summary>
        public string CatalogName { get; set; }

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

		#endregion
	}
}
