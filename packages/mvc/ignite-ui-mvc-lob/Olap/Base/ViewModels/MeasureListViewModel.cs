using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using Infragistics.Olap.Data;
using System.Linq;

namespace Infragistics.Olap
{
	/// <summary>
	/// Base implementation of measures list view model functionality.
	/// </summary>
	public class MeasureListViewModel : IMeasureListViewModel
    {
        private IList<IMeasure> _measuresList;
	    private string _caption;
        #region Constructor

        /// <summary>
		/// Initializes a new instance of the <see cref="MeasureListViewModel"/> class.
		/// </summary>
		/// <param name="caption">Caption of the member.</param>
		/// <param name="measures">List of measure items that this item represent.</param>
		public MeasureListViewModel(string caption, AreaItemsCollection measures)
		{
			this._caption = caption;
            this._measuresList = measures.Select(m => ((IMeasureViewModel) m).Measure).ToList();
            this.Measures = new OlapElementCollection<IMeasure>(this._measuresList);
            this.Index = -1;
            measures.CollectionChanged += this.Measures_CollectionChanged;
		}

        private void Measures_CollectionChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            AreaItemsCollection measuresCollection = (AreaItemsCollection) sender;
            this._measuresList = measuresCollection.Select(m => ((IMeasureViewModel)m).Measure).ToList();
            this.Measures = new OlapElementCollection<IMeasure>(this._measuresList);            
        }

        #endregion // Constructor

        #region Properties

        /// <summary>
        /// Gets the list of <see cref="IMeasure"/> items that <see cref="IMeasureListViewModel"/> represents.
        /// </summary>
        /// <value></value>
        public OlapElementCollection<IMeasure> Measures
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets or sets where measures are placed when more than one measure is applied.
        /// </summary>
        /// <value></value>
        public MeasureListLocation MeasureListLocation
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the index of this <see cref="IMeasureListViewModel"/> in its paret <see cref="AreaItemsCollection"/>.
        /// </summary>
        public int Index
        {
            get; set;
        }

        /// <summary>
        /// Gets the string representation for the list of measures.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption
        {
            get { return this._caption;  }
        }

        /// <summary>
        /// Gets an instance of object which uniquely identifies this instance.
        /// </summary>
	    public object CompareKey
	    {
            get { return null; }
	    }

        #endregion // Properties

        #region Methods

        /// <summary>
        /// Recreate the <see cref="Measures"/> collection.
        /// </summary>
        /// <param name="measures">The list of new content for <see cref="Measures"/> collection.</param>
        public void UpdateMeasures(IList<IMeasure> measures)
        {
            this.Measures = new OlapElementCollection<IMeasure>(measures);
        }

        #endregion Methods

        /// <summary>
        /// Implementation of the <see cref="IComparable.CompareTo(object)"/>.
        /// </summary>
        /// <param name="obj"></param>
        /// <returns></returns>
        public int CompareTo(object obj)
        {
            return -1;
        }
    }
}
