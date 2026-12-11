namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents a measure within a cube
    /// </summary>
    public class Measure : IMeasure, ICoreOlapElement
    {
        private int _hashCode;

        #region Constructor
        /// <summary>
        /// Initializes a new instance of the <see cref="Measure"/> class.
        /// </summary>
        /// <remarks> Use it only for serialization. </remarks>
        public Measure()
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="Measure"/> class.
        /// </summary>
        /// <param name="name">The name of the measure.</param>
        /// <param name="uniqueName">The unique name of the measure.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="description">The description.</param>
        /// <param name="groupName">The name of the group this measure belongs to.</param>
        /// <param name="aggregatorType">The <see cref="AggregatorType"/> that identifies how a measure was derived.</param>
        public Measure(
            string name, 
            string uniqueName, 
            string caption, 
            string description, 
            string groupName,
            AggregatorType aggregatorType)
        {
            this.Name = name;
            this.UniqueName = uniqueName;
            this.Caption = caption;
            this.Description = description;
        	this.GroupName = groupName;
            this.AggregatorType = aggregatorType;
            _hashCode = uniqueName.GetHashCode();
        }

        #endregion

        #region Properties

        #region Implementation of IMeasure

        /// <summary>
        /// Gets the name of the measure.
        /// </summary>
        /// <value>The name of the measure.</value>
        public string Name { get; private set; }

        /// <summary>
        /// Gets the unique name of the measure.
        /// </summary>
        /// <value>The unique name of the measure.</value>
        public string UniqueName { get; private set; }

        /// <summary>
        /// Gets the caption of the measure.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption { get; private set; }

        /// <summary>
        /// Gets the description of the measure.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; private set; }

		/// <summary>
        /// Gets the name of the measure group measure belongs to.
		/// </summary>
		/// <value>The name of the measure group.</value>
		public string GroupName { get; private set; }

        /// <summary>
        /// Gets or sets the <see cref="AggregatorType"/> that identifies how a measure was derived.
        /// </summary>
        public AggregatorType AggregatorType { get; set; }

        /// <summary>
        /// Gets or sets the measure display folder.
        /// </summary>
        public string MeasureDisplayFolder { get; protected internal set; }

        #endregion // Implementation of IMeasure

        #endregion // Properties

        #region Methods
        /// <summary>
        /// Returns a hash code for this instance.
        /// </summary>
        /// <returns>
        /// A hash code for this instance, suitable for use in hashing algorithms and data structures like a hash table. 
        /// </returns>
        public override int GetHashCode()
        {
            return this._hashCode;
        }

        #endregion // Methods
    }

    /// <summary>
    /// Represents a KPI within a cube
    /// </summary>
    public class Kpi : IKpi, IAreaItemViewModel
    {
        #region Properties

        /// <summary>
        /// Gets the name of the KPI.
        /// </summary>
        /// <value>The name of the measure.</value>
        public string Name { get; protected internal set; }

        /// <summary>
        /// Gets the unique name of the measure.
        /// </summary>
        /// <value>The unique name of the measure.</value>
        public string UniqueName { get; protected internal set; }

        /// <summary>
        /// Gets the caption of the measure.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption { get; protected internal set; }

        /// <summary>
        /// Gets the description of the measure.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; protected internal set; }

        /// <summary>
        /// Gets the name of the measure group measure belongs to.
        /// </summary>
        /// <value>The name of the measure group.</value>
        public string MeasureGroupName { get; protected internal set; }

        /// <summary>
        /// Gets or sets the measure display folder.
        /// </summary>
        public string KpiDisplayFolder { get; protected internal set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Value.
        /// </summary>
        public string KpiValue { get; protected internal set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Goal.
        /// </summary>
        public string KpiGoal { get; protected internal set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Status.
        /// </summary>
        public string KpiStatus { get; protected internal set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Trend.
        /// </summary>
        public string KpiTrend { get; protected internal set; }

        /// <summary>
        /// The default Status graphical representation of the KPI.
        /// </summary>
        public string KpiStatusGraphic { get; protected internal set; }

        /// <summary>
        /// The default Trend graphical representation of the KPI.
        /// </summary>
        public string KpiTrendGraphic { get; protected internal set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Weight.
        /// </summary>
        public string KpiWeight { get; protected internal set; }

        /// <summary>
        /// The name of the parent KPI.
        /// </summary>
        public string ParentKpiName { get; protected internal set; }

        /// <summary>
        /// The unique name of the member in the time dimension that defines the temporal context of the KPI.
        /// </summary>
        public string CurrentTimeMember { get; protected internal set; }

        #endregion // Properties

        string IAreaItemViewModel.Caption
        {
            get { return this.Caption; }
        }

        object IAreaItemViewModel.CompareKey
        {
            get { return this.UniqueName; }
        }

        int System.IComparable.CompareTo(object obj)
        {
            var compared = obj as Kpi;
            if (compared == null)
            {
                return -1;
            }

            return this.UniqueName.CompareTo(compared.UniqueName);
        }
    }

    /// <summary>
    /// A measure related to specified KPI item from the server.
    /// </summary>
    public class KpiMeasure : Measure
    {
        /// <summary>
        /// Prevents a default instance of the <see cref="KpiMeasure" /> class from being created.
        /// </summary>
        /// <param name="kpi">The kpi.</param>
        /// <param name="uniqueName">Name of the unique.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="kpiGraphic">The kpi graphic.</param>
        internal KpiMeasure(IKpi kpi, string uniqueName, string caption, string kpiGraphic = null) :
            base(uniqueName, uniqueName, caption, string.Empty, string.Empty, AggregatorType.None)
        {
            this.Kpi = kpi;
            this.Graphic = kpiGraphic;
        }

        /// <summary>
        /// Gets the KPI item this measure is realted to.
        /// </summary>
        public IKpi Kpi { get; private set; }

        /// <summary>
        /// Gets the default graphic for the related KPI to be displayed with.
        /// </summary>
        public string Graphic { get; private set; }        
    }
}
