using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains a collection of <see cref="Axis"/> elements representing axis data contained by a root element.
    /// </summary>
    /// <remarks>
    /// Under the Axes element, the Axis elements are listed in the order that they occur in the dataset, starting at zero. The AxisFormat XMLA property setting determines how Axis elements are formatted.
    /// </remarks>
    public class Axes
    {
        #region Constants

        /// <summary>
        /// The name of the tag for Axes element
        /// </summary>
        public const string TagName = "Axes";

        #endregion // Constants

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="Axes"/> class.
        /// </summary>
        /// <param name="axesCollection">Collection of Axis.</param>
        public Axes(IEnumerable<Axis> axesCollection)
        {
            this.AxesCollection = axesCollection;
        }

        #endregion // Constructors

        #region Properties

        #region AxesCollection

        /// <summary>
        /// Gets the collection of <see cref="Axis"/>.
        /// </summary>
        /// <value>Collection of <see cref="Axis"/>.</value>
        public IEnumerable<Axis> AxesCollection { get; private set; }

        #endregion // AxesCollection

        #endregion // Properties
    }
}
