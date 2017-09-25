using System;
using Infragistics.Olap.Data;
using System.Collections.ObjectModel;
using System.Linq;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provide a wrapper for the Measure to be used in the View
    /// </summary>
    public class BaseMeasureViewModel : ViewModelBase, IMeasureViewModel
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="BaseMeasureViewModel"/> class.
        /// </summary>
        /// <param name="olapViewModel">The instance of the <see cref="IOlapViewModel"/> in which context the <paramref name="measure"/> exists.</param>
        /// <param name="provider">The model provider which will be used to get the data.</param>
        /// <param name="cube">The cube in which the hierarchy to be filtered belongs.</param>
        /// <param name="measure">The measure to be displayed in the filter.</param>
        public BaseMeasureViewModel(IOlapViewModel olapViewModel, IDataProvider provider, ICube cube, IMeasure measure)
        {
            this.ViewModel = olapViewModel;
            this.DataProvider = provider;
            this.Cube = cube;
            this.Measure = measure;

            ISupportFilters filterableViewModel = olapViewModel as ISupportFilters;
            if (filterableViewModel != null &&
                ((filterableViewModel.SupportedDateConditions != null && filterableViewModel.SupportedDateConditions.Any()) ||
                (filterableViewModel.SupportedLabelConditions != null && filterableViewModel.SupportedLabelConditions.Any()) ||
                (filterableViewModel.SupportedTopValueConditions != null && filterableViewModel.SupportedTopValueConditions.Any()) ||
                (filterableViewModel.SupportedValueConditions != null && filterableViewModel.SupportedValueConditions.Any())))                
            {
                FilterableMeasureViewModel = new FilterableMeasureViewModel(olapViewModel, measure);
            }
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="BaseMeasureViewModel"/> class.
        /// The purpose of protected default constructor in this implementation is to hide the default constructor.
        /// </summary>
        protected BaseMeasureViewModel()
        {
        }

        #endregion // Constructors

        #region Properties

        #region IMeasureViewModel

        /// <summary>
        /// See <see cref="IMeasureViewModel.DataProvider"/>.
        /// </summary>
        public IDataProvider DataProvider { get; private set; }

        /// <summary>
        /// See <see cref="IMeasureViewModel.Measure"/>.
        /// </summary>
        public IMeasure Measure { get; private set; }

        /// <summary>
        /// See <see cref="IMeasureViewModel.FilterableMeasureViewModel"/>.
        /// </summary>
        public IFilterableMeasureViewModel FilterableMeasureViewModel { get; private set; }

        #endregion // IMeasureViewModel

        #region IAreaItemViewModel

        /// <summary>
        /// See <see cref="IAreaItemViewModel.Caption"/>.
        /// </summary>
        public string Caption
        {
            get
            {
                return this.Measure != null ? this.Measure.Caption : null;
            }
        }

        /// <summary>
        /// See <see cref="IAreaItemViewModel.CompareKey"/>.
        /// </summary>
        public object CompareKey
        {
            get { return this.Measure.UniqueName; }
        }

        #endregion // IAreaItemViewModel

        #region Public

        /// <summary>
        /// Gets the <see cref="IOlapViewModel"/> in which context this <see cref="IMeasureViewModel"/> exists.
        /// </summary>
        public IOlapViewModel ViewModel { get; private set; }

        /// <summary>
        /// Gets the cube to which the measure belongs.
        /// </summary>
        /// <value>The cube to which the measure belongs.</value>
        public ICube Cube { get; private set; }

        #endregion // Public

        #endregion // Properties

        #region Methods

        #region IComparable

        /// <summary>
        /// Compares the current instance with another object of the same type and returns an integer that indicates whether the current instance precedes, follows, or occurs in the same position in the sort order as the other object.
        /// </summary>
        /// <param name="obj">An object to compare with this instance.</param>
        /// <returns>
        /// A 32-bit signed integer that indicates the relative order of the objects being compared. The return value has these meanings: Value Meaning Less than zero This instance is less than <paramref name="obj"/>. Zero This instance is equal to <paramref name="obj"/>. Greater than zero This instance is greater than <paramref name="obj"/>.
        /// </returns>
        /// <exception cref="T:System.ArgumentException">
        /// <paramref name="obj"/> is not the same type as this instance. </exception>
        public virtual int CompareTo(object obj)
        {
            IAreaItemViewModel comparedInstance = obj as IAreaItemViewModel;
            if (comparedInstance != null && comparedInstance.CompareKey != null &&
                comparedInstance.CompareKey.Equals(this.CompareKey))
            {
                return 0;
            }

            return -1;
        }

        #endregion // IComparable

        #endregion // Methods
    }
}