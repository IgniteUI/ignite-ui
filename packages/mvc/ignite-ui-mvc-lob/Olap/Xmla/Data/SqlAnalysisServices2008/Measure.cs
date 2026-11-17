namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a measure within a cube
    /// </summary>
    public class Measure : Base.Measure
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Measure"/> class.
        /// </summary>
        /// <param name="name">The name of the measure.</param>
        /// <param name="uniqueName">The unique name of the measure.</param>
        /// <param name="caption">The caption.</param>
        /// <param name="description">The description.</param>
        /// <param name="defaultFormat">The default format string for the measure.</param>
        /// <param name="groupName">The name of the group this measure belongs to.</param>
        /// <param name="aggregatorType">The <see cref="AggregatorType"/> that identifies how a measure was derived.</param>
        public Measure(
            string name,
            string uniqueName,
            string caption,
            string description,
            string defaultFormat,
            string groupName,
            AggregatorType aggregatorType)
            : base(name, uniqueName, caption, description, groupName, aggregatorType)
        {
            this.DefaultFormatString = defaultFormat;
        }

        #endregion

        #region DefaultFormatString

        /// <summary>
        /// Gets the default format string for the measure.
        /// </summary>
        /// <value>The default format.</value>
        public string DefaultFormatString { get; private set; }

        /// <summary>
        /// Gets or sets the measure display folder.
        /// </summary>
        public new string MeasureDisplayFolder
        {
            get { return base.MeasureDisplayFolder; }
            protected internal set { base.MeasureDisplayFolder = value; }
        }

        #endregion // DefaultFormatString
    }
}
