namespace Infragistics.Olap.Model.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a dimension within a cube
    /// </summary>
    public class MeasureGroup : Infragistics.Olap.Data.Base.MeasureGroup
    {
        #region Constructor

        /// <summary>
		/// Initializes a new instance of the <see cref="MeasureGroup"/> class.
        /// </summary>
        /// <param name="name">The name of the dimension.</param>
        /// <param name="caption">The caption of the dimension.</param>
        /// <param name="description">The description of the dimension.</param>
		public MeasureGroup(string name, string caption, string description)
			: base(name, caption, description)
        {
        }

        #endregion

        #region Properties

        #endregion // Properties
    }
}
