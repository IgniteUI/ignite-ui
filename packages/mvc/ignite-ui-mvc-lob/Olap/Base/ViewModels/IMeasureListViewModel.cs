using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents a special member type of multidimentional cube produced by multiple mesure members. 
    /// </summary>
    public interface IMeasureListViewModel : IAreaItemViewModel
    {
        #region Properties

        /// <summary>
        /// Gets the list of <see cref="IMeasure"/> items that <see cref="IMeasureListViewModel"/> represents.
        /// </summary>
        OlapElementCollection<IMeasure> Measures
        { 
            get;
        }

        /// <summary>
        /// Gets or sets where measures are placed when more than one measure is applied.
        /// </summary>
        /// <value></value>
        MeasureListLocation MeasureListLocation
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the index of this <see cref="IMeasureListViewModel"/> in its paret <see cref="AreaItemsCollection"/>.
        /// </summary>
        int Index
        {
            get; set;
        }

        #endregion // Properties
    }
}
