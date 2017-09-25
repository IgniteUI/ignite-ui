namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// Represents a measure within a cube
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif

#if MVC
    internal class Measure : ICoreOlapElement
#elif WINFORMS
    public class Measure : ICoreOlapElement
#else
    internal class Measure : ICoreOlapElement
#endif
    {
#if WINFORMS
        internal Measure(){}
#endif        

        #region Properties

        /// <summary>
        /// Gets the name of the measure.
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
        /// Gets or sets the <see cref="AggregatorType"/> that identifies how a measure was derived.
        /// </summary>
        public AggregatorType AggregatorType { get; set; }

        /// <summary>
        /// Gets the default format string for the measure.
        /// </summary>
        /// <value>The default format.</value>
        public string DefaultFormatString { get; set; }

        /// <summary>
        /// Gets or sets the measure display folder.
        /// </summary>
        public string MeasureDisplayFolder { get; set; }

        #endregion // Properties
    }

#if TINYCLR
    [System.Runtime.CompilerServices.WidgetModule("OlapDataSource")]
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal class KpiMeasure : Measure
#elif WINFORMS
    /// <summary>
    /// Represents a Key Performance Indicator within a cube.
    /// </summary>
    public class KpiMeasure : Measure
#else
    internal class KpiMeasure : Measure
#endif
    {
        protected KpiMeasure(string uniqueName, string caption)
        {
            this.UniqueName = uniqueName;
            this.Caption = caption;
        }

        public string Graphic { get; set; }

        public static KpiMeasure CreateKpiValueMeasure(Kpi kpi)
        {
            return new KpiMeasure(kpi.KpiValue, kpi.Caption + " Value");
        }

        public static KpiMeasure CreateKpiGoalMeasure(Kpi kpi)
        {
            return new KpiMeasure(kpi.KpiGoal, kpi.Caption + " Goal");
        }

        public static KpiMeasure CreateKpiWeightMeasure(Kpi kpi)
        {
            return new KpiMeasure(kpi.KpiWeight, kpi.Caption + " Weight");
        }

        public static KpiMeasure CreateKpiStatusMeasure(Kpi kpi)
        {
            var measure = new KpiMeasure(kpi.KpiStatus, kpi.Caption + " Status");
            measure.Graphic = kpi.KpiStatusGraphic;
            return measure;
        }

        public static KpiMeasure CreateKpiTrendMeasure(Kpi kpi)
        {
            var measure = new KpiMeasure(kpi.KpiTrend, kpi.Caption + " Trend");
            measure.Graphic = kpi.KpiTrendGraphic;
            return measure;
        }
    }

}
