using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Collections.Specialized;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides an information about the rules used when the query and its sets and axes are composed.
    /// </summary>
    public class MdxSettings
    {
        // set properties
        private bool _addVisualTotalsOnRows;
        private bool _addVisualTotalsOnColumns;
        private bool _addCalculatedMembersOnRows;
        private bool _addCalculatedMembersOnColumns;
        private bool _hierarchizeRows;
        private bool _hierarchizeColumns;

        // axis properties
        private bool _distinctOnRows;
        private bool _distinctOnColumns;
        private bool _nonEmptyOnRows;
        private bool _nonEmptyOnColumns;
        private bool _addDimensionPropertiesOnRows;
        private bool _addDimensionPropertiesOnColumns;

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxSettings"/> class.
        /// </summary>
        public MdxSettings()
        {
            this.ColumnsAxisSettings = new MdxDimensionAxisSettings();
            this.RowsAxisSettings = new MdxDimensionAxisSettings();
            this.SlicerAxisSettings = new MdxSlicerAxisSettings();

            this.NonEmptyOnRows = true;
            this.NonEmptyOnColumns = true;
            var dimensionRowProperties = new ObservableCollection<string>();
            dimensionRowProperties.CollectionChanged += this.DimensionRowPropertiesCollectionChanged;
            this.DimensionPropertiesOnRows = dimensionRowProperties;

            var dimensionColumnProperties = new ObservableCollection<string>();
            dimensionColumnProperties.CollectionChanged += this.DimensionColumnPropertiesCollectionChanged;
            this.DimensionPropertiesOnColumns = dimensionColumnProperties;

            this.AddDimensionPropertiesOnRows = true;
            this.AddDimensionPropertiesOnColumns = true;

            this.AddCalculatedMembersOnRows = true;
            this.AddCalculatedMembersOnColumns = true;

            this.ResetToDefaultDimensionPropertiesImpl(this.DimensionPropertiesOnRows);
            this.ResetToDefaultDimensionPropertiesImpl(this.DimensionPropertiesOnColumns);
        }

        private void DimensionRowPropertiesCollectionChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            this.RowsAxisSettings.DimensionProperties.Clear();
            foreach (string rowDimProperty in this.DimensionPropertiesOnRows)
            {
                this.RowsAxisSettings.DimensionProperties.Add(rowDimProperty);
            }
        }

        private void DimensionColumnPropertiesCollectionChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            this.ColumnsAxisSettings.DimensionProperties.Clear();
            foreach (string columnDimProperty in this.DimensionPropertiesOnColumns)
            {
                this.ColumnsAxisSettings.DimensionProperties.Add(columnDimProperty);
            }
        }

        /// <summary>
        /// Gets the columns axis MDX settings.
        /// </summary>
        public MdxDimensionAxisSettings ColumnsAxisSettings { get; private set; }

        /// <summary>
        /// Gets the rows axis MDX settings.
        /// </summary>
        public MdxDimensionAxisSettings RowsAxisSettings { get; private set; }

        /// <summary>
        /// Gets the slicer axis MDX settings.
        /// </summary>
        public MdxSlicerAxisSettings SlicerAxisSettings { get; private set; }

        // set properties
        /// <summary>
        /// Gets or sets a value indicating whether the set's expression on rows axis is wrapped with <c>VisualTotals</c> method call.
        /// </summary>
        /// <value>
        ///   <c>true</c> if set's expression is wrapped with <c>VisualTotals</c> method call; otherwise, <c>false</c>.
        /// </value>
        public bool VisualTotalsOnRows
        {
            get { return this._addVisualTotalsOnRows; }
            set
            {
                if (this._addVisualTotalsOnRows != value)
                {
                    this._addVisualTotalsOnRows = value;
                    this.RowsAxisSettings.VisualTotals = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the set's expression on column axis is wrapped with <c>VisualTotals</c> method call.
        /// </summary>
        /// <value>
        ///   <c>true</c> if set's expression is wrapped with <c>VisualTotals</c> method call; otherwise, <c>false</c>.
        /// </value>
        public bool VisualTotalsOnColumns
        {
            get { return this._addVisualTotalsOnColumns; }
            set
            {
                if (this._addVisualTotalsOnColumns != value)
                {
                    this._addVisualTotalsOnColumns = value;
                    this.ColumnsAxisSettings.VisualTotals = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the set's expression on rows axis is wrapped with <c>AddCalculatedMembers</c> method call.
        /// </summary>
        /// <value>
        ///   <c>true</c> if set's expression is wrapped with <c>AddCalculatedMembers</c> method call; otherwise, <c>false</c>.
        /// </value>
        public bool AddCalculatedMembersOnRows
        {
            get { return this._addCalculatedMembersOnRows; }
            set
            {
                if (this._addCalculatedMembersOnRows != value)
                {
                    this._addCalculatedMembersOnRows = value;
                    this.RowsAxisSettings.AddCalculatedMembers = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the set's expression on columns axis is wrapped with <c>AddCalculatedMembers</c> method call.
        /// </summary>
        /// <value>
        ///   <c>true</c> if set's expression is wrapped with <c>AddCalculatedMembers</c> method call; otherwise, <c>false</c>.
        /// </value>
        public bool AddCalculatedMembersOnColumns
        {
            get { return this._addCalculatedMembersOnColumns; }
            set
            {
                if (this._addCalculatedMembersOnColumns != value)
                {
                    this._addCalculatedMembersOnColumns = value;
                    this.ColumnsAxisSettings.AddCalculatedMembers = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the axis' expression on rows axis is wrapped with <c>Hierarchize</c> method call.
        /// </summary>
        /// <value>
        ///   <c>true</c> if set's expression is wrapped with <c>Hierarchize</c> method call; otherwise, <c>false</c>.
        /// </value>
        public bool HierarchizeRows
        {
            get { return this._hierarchizeRows; }
            set
            {
                if (this._hierarchizeRows != value)
                {
                    this._hierarchizeRows = value;
                    this.RowsAxisSettings.Hierarchize = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the axis' expression on columns axis is wrapped with <c>Hierarchize</c> method call.
        /// </summary>
        /// <value>
        ///   <c>true</c> if set's expression is wrapped with <c>Hierarchize</c> method call; otherwise, <c>false</c>.
        /// </value>
        public bool HierarchizeColumns
        {
            get { return this._hierarchizeColumns; }
            set
            {
                if (this._hierarchizeColumns != value)
                {
                    this._hierarchizeColumns = value;
                    this.ColumnsAxisSettings.Hierarchize = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the row's axis expression should be wrapped with <c>Distinct</c> method.
        /// </summary>
        public bool DistinctOnRows
        {
            get { return this._distinctOnRows; }
            set
            {
                if (this._distinctOnRows != value)
                {
                    this._distinctOnRows = value;
                    this.RowsAxisSettings.Distinct = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the columns' axis expression should be wrapped with <c>Distinct</c> method.
        /// </summary>
        public bool DistinctOnColumns
        {
            get { return this._distinctOnColumns; }
            set
            {
                if (this._distinctOnColumns != value)
                {
                    this._distinctOnColumns = value;
                    this.ColumnsAxisSettings.Distinct = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether <c>NON EMPTY</c> clause is present for rows axis expression.
        /// </summary>
        public bool NonEmptyOnRows
        {
            get { return this._nonEmptyOnRows; }
            set
            {
                if (this._nonEmptyOnRows != value)
                {
                    this._nonEmptyOnRows = value;
                    this.RowsAxisSettings.NonEmpty = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether <c>NON EMPTY</c> clause is present for columns axis expression.
        /// </summary>
        public bool NonEmptyOnColumns
        {
            get { return this._nonEmptyOnColumns; }
            set
            {
                if (this._nonEmptyOnColumns != value)
                {
                    this._nonEmptyOnColumns = value;
                    this.ColumnsAxisSettings.NonEmpty = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether <c>DIMENSION PROPERTIES</c> clause is present for rows axis expression.
        /// </summary>
        public bool AddDimensionPropertiesOnRows
        {
            get { return this._addDimensionPropertiesOnRows; }
            set
            {
                if (this._addDimensionPropertiesOnRows != value)
                {
                    this._addDimensionPropertiesOnRows = value;
                    this.RowsAxisSettings.AddDimensionProperties = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether <c>DIMENSION PROPERTIES</c> clause is present for columns axis expression.
        /// </summary>
        public bool AddDimensionPropertiesOnColumns
        {
            get { return this._addDimensionPropertiesOnColumns; }
            set
            {
                if (this._addDimensionPropertiesOnColumns != value)
                {
                    this._addDimensionPropertiesOnColumns = value;
                    this.ColumnsAxisSettings.AddDimensionProperties = value;
                }
            }
        }

        /// <summary>
        /// Gets the list of the dimension properties to be present on rows axis.
        /// </summary>
        public IList<string> DimensionPropertiesOnRows
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets the list of the dimension properties to be present on columns axis.
        /// </summary>
        public IList<string> DimensionPropertiesOnColumns
        {
            get;
            private set;
        }

        /// <summary>
        /// Populates the list with the default minimum of the dimension properties.
        /// </summary>
        /// <param name="dimensionProperties">The dimension properties.</param>
        public virtual void ResetToDefaultDimensionProperties(IList<string> dimensionProperties)
        {
            this.ResetToDefaultDimensionPropertiesImpl(dimensionProperties);
        }

        private void ResetToDefaultDimensionPropertiesImpl(IList<string> dimensionProperties)
        {
            dimensionProperties.Clear();
            dimensionProperties.Add("CHILDREN_CARDINALITY");
            dimensionProperties.Add("PARENT_UNIQUE_NAME");
            //dimensionProperties.Add("MEMBER_TYPE");
        }
    }

    /// <summary>
    /// Provides a settings for MDX axis generation.
    /// </summary>
    public abstract class MdxAxisSettings
    {        
    }

    /// <summary>
    /// Provides a settings for MDX slicer axis generation.
    /// </summary>
    public class MdxSlicerAxisSettings : MdxAxisSettings
    {        
    }

    /// <summary>
    /// Provides a settings for MDX dimension axis generation.
    /// </summary>
    public class MdxDimensionAxisSettings : MdxAxisSettings
    {
        private bool _addVisualTotals;
        private bool _addCalculatedMembers;

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxDimensionAxisSettings"/> class.
        /// </summary>
        public MdxDimensionAxisSettings()
        {
            this.DimensionProperties = new List<string>();
            this.MdxSetSettings = new MdxSetSettings();
        }

        /// <summary>
        /// Gets the MDX set settings applied to all sets of this axis.
        /// </summary>
        public MdxSetSettings MdxSetSettings { get; private set; }

        /// <summary>
        /// Gets or sets a value indicating whether the axis' expression should be wrapped with <c>Hierarchize</c> method.
        /// </summary>
        public bool Hierarchize { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether the axis' expression should be wrapped with <c>Distinct</c> method.
        /// </summary>
        public bool Distinct { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether <c>NON EMPTY</c> clause is present for axis' expression.
        /// </summary>
        public bool NonEmpty{ get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether <c>DIMENSION PROPERTIES</c> clause is present for axis' expression.
        /// </summary>
        public bool AddDimensionProperties { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether all set expressions of this axis should be wrapped with <c>VisualTotals</c> method.
        /// </summary>
        public bool VisualTotals
        {
            get { return this._addVisualTotals; }
            set
            {
                if (this._addVisualTotals != value)
                {
                    this._addVisualTotals = value;
                    this.MdxSetSettings.VisualTotals = value;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether all set expressions of this axis should be wrapped with <c>AddCalculatedMembers</c> method.
        /// </summary>
        public bool AddCalculatedMembers
        {
            get { return this._addCalculatedMembers; }
            set
            {
                if (this._addCalculatedMembers != value)
                {
                    this._addCalculatedMembers = value;
                    this.MdxSetSettings.AddCalculatedMembers = value;
                }
            }
        }

        /// <summary>
        /// Gets the list of the dimension properties to be present on this axis expression.
        /// </summary>
        public IList<string> DimensionProperties
        {
            get;
            private set;
        }
    }

    /// <summary>
    /// Provides a settings for MDX set generation.
    /// </summary>
    public class MdxSetSettings
    {
        /// <summary>
        /// Gets or sets a value indicating whether set expression should be wrapped with <c>VisualTotals</c> method.
        /// </summary>
        public bool VisualTotals { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether set expression should be wrapped with <c>AddCalculatedMembers</c> method.
        /// </summary>
        public bool AddCalculatedMembers { get; set; }
    }
}