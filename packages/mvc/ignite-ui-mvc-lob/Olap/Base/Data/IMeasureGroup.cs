namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents a dimension within a cube
    /// </summary>
    public interface IMeasureGroup : IOlapElement
    {
        #region Properties

        /// <summary>
        /// Gets the description of the measure group.
        /// </summary>
		/// <value>The description of measure group.</value>
        string Description { get; }        

        #endregion Properties
    }
}
