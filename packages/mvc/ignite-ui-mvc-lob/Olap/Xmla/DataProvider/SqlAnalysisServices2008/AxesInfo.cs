using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains a collection of <see cref="AxisInfo"/> elements, representing the axis metadata contained by the parent <see cref="OlapInfo"/> element.
    /// </summary>
    /// <remarks>
    /// The AxesInfo element contains one AxisInfo element for each axis within the multidimensional dataset returned by a root element 
    /// </remarks>
    public class AxesInfo
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="AxesInfo"/> class.
        /// </summary>
        /// <param name="axes">The collection of axis.</param>
        public AxesInfo(IEnumerable<AxisInfo> axes)
        {
            this.Axes = axes;
        }

        #endregion // Constructor

        #region Properties

        #region Axes

        /// <summary>
        /// Gets the collection of <see cref="AxisInfo"/>.
        /// </summary>
        /// <value>Collection of <see cref="AxisInfo"/>.</value>
        public IEnumerable<AxisInfo> Axes { get; private set; }

        #endregion // Axes

        #endregion // Properties
    }
}
