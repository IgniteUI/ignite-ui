using Infragistics.Olap.Data;
using System.Collections.ObjectModel;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provide a wrapper for the Measure to be used in the View
    /// </summary>
    public interface IMeasureViewModel : IAreaItemViewModel
    {
        #region Properties

        /// <summary>
        /// Gets the model provider which is responsible for providing the data.
        /// </summary>
        /// <value>The model provider.</value>
        IDataProvider DataProvider { get; }

        /// <summary>
        /// Gets the measure which will be used in the view model.
        /// </summary>
        /// <value>The measure.</value>
        IMeasure Measure { get; }

        /// <summary>
        /// A view model for the measure filtering dialog.
        /// </summary>
        IFilterableMeasureViewModel FilterableMeasureViewModel { get; }

        #endregion // Properties
    }
}
