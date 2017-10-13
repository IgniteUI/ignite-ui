namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// Represents a KPI within a cube
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal class Kpi : ICoreOlapElement
#elif WINFORMS
    public class Kpi : ICoreOlapElement
#else
    internal class Kpi : ICoreOlapElement
#endif
    {
        #region Properties

        /// <summary>
        /// Gets the name of the KPI.
        /// </summary>
        /// <value>The name of the measure.</value>
        public string Name { get; set; }

        /// <summary>
        /// Gets the unique name of the measure.
        /// </summary>
        /// <value>The unique name of the measure.</value>
        public string UniqueName { get; set; }

        /// <summary>
        /// Gets the caption of the measure.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption { get; set; }

        /// <summary>
        /// Gets the description of the measure.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; set; }

        /// <summary>
        /// Gets the name of the measure group measure belongs to.
        /// </summary>
        /// <value>The name of the measure group.</value>
        public string MeasureGroupName { get; set; }

        /// <summary>
        /// Gets or sets the measure display folder.
        /// </summary>
        public string KpiDisplayFolder { get; set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Value.
        /// </summary>
        public string KpiValue { get; set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Goal.
        /// </summary>
        public string KpiGoal { get; set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Status.
        /// </summary>
        public string KpiStatus { get; set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Trend.
        /// </summary>
        public string KpiTrend { get; set; }

        /// <summary>
        /// The default Status graphical representation of the KPI.
        /// </summary>
        public string KpiStatusGraphic { get; set; }

        /// <summary>
        /// The default Trend graphical representation of the KPI.
        /// </summary>
        public string KpiTrendGraphic { get; set; }

        /// <summary>
        /// The unique name of the member in the measures dimension for the KPI Weight.
        /// </summary>
        public string KpiWeight { get; set; }

        /// <summary>
        /// The name of the parent KPI.
        /// </summary>
        public string ParentKpiName { get; set; }

        /// <summary>
        /// The unique name of the member in the time dimension that defines the temporal context of the KPI.
        /// </summary>
        public string CurrentTimeMember { get; set; }

        #endregion // Properties
    }
}
