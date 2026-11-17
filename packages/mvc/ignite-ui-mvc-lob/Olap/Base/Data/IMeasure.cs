namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents a measure within a cube
    /// </summary>
    public interface IMeasure : IOlapElement
    {
        #region Properties

        /// <summary>
        /// Gets the description of the measure.
        /// </summary>
        /// <value>The description.</value>
        string Description { get; }

		/// <summary>
		/// Gets the name of the measue group measure belongs to.
		/// </summary>
		string GroupName { get; }

        /// <summary>
        /// Gets or sets the <see cref="AggregatorType"/> that identifies how a measure was derived.
        /// </summary>
        AggregatorType AggregatorType { get; set; }

        #endregion // Properties
    }

    /// <summary>
    /// Represents a KPI within a cube
    /// </summary>
    public interface IKpi : IOlapElement
    {
        #region Properties
        /// <summary>
        /// Gets the description of the measure.
        /// </summary>
        /// <value>The description.</value>
        string Description { get; }

        /// <summary>
        /// Gets the name of the measure group measure belongs to.
        /// </summary>
        /// <value>The name of the measure group.</value>
        string MeasureGroupName { get; }

        /// <summary>
        /// Gets or sets the measure display folder.
        /// </summary>
        string KpiDisplayFolder { get; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Value.
        /// </summary>
        string KpiValue { get; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Goal.
        /// </summary>
        string KpiGoal { get; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Status.
        /// </summary>
        string KpiStatus { get; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Trend.
        /// </summary>
        string KpiTrend { get; }

        /// <summary>
        /// The default Status graphical representation of the KPI.
        /// </summary>
        string KpiStatusGraphic { get; }

        /// <summary>
        /// The default Trend graphical representation of the KPI.
        /// </summary>
        string KpiTrendGraphic { get; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Weight.
        /// </summary>
        string KpiWeight { get; }

        /// <summary>
        /// The name of the parent KPI.
        /// </summary>
        string ParentKpiName { get; }

        /// <summary>
        /// The unique name of the member in the time dimension that defines the temporal context of the KPI.
        /// </summary>
        string CurrentTimeMember { get; }

        #endregion // Properties
    }
}
