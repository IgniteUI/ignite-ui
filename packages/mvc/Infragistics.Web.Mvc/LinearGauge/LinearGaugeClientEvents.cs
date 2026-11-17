namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by LinearGauge (igLinearGauge widget)
	/// </summary>
	public static class LinearGaugeClientEvents
	{
        /// <summary>
        /// Event which is raised when a label of the linear gauge is formatted.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to linear gauge widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of linear gauge scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of linear gauge scale.<br></br>
        /// Use ui.value to obtain the value on the linear gauge scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// </summary>
		public const string FormatLabel = "formatLabel";

        /// <summary>
        /// Event which is raised when a label of the linear gauge is aligned along the scale.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to linear gauge widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of linear gauge scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of linear gauge scale.<br></br>
        /// Use ui.value to obtain the value on the linear gauge scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// Use ui.width to obtain the width of the label.<br></br>
        /// Use ui.height to obtain the height of the label.<br></br>
        /// Use ui.offsetX to obtain the X offset of the label on the linear gauge scale.<br></br>
        /// Use ui.offsetY to obtain the Y offset of the label on the linear gauge scale.
        /// </summary>
		public const string AlignLabel = "alignLabel";		
	}
}