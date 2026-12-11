namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by RadialGauge (igRadialGauge widget)
	/// </summary>
	public static class RadialGaugeClientEvents
	{
        /// <summary>
        /// Event which is raised when a label of the gauge is formatted.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to gauge widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of gauge scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of gauge scale.<br></br>
        /// Use ui.startAngle to obtain the starting angle of gauge scale.
        /// Use ui.endAngle to obtain the ending angle of gauge scale.<br></br>
        /// Use ui.angle to obtain the angle on the gauge scale at which the label will be located.<br></br>
        /// Use ui.value to obtain the value on the gauge scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// </summary>
		public const string FormatLabel = "formatLabel";

        /// <summary>
        /// Event which is raised when a label of the gauge is aligned along the scale.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to gauge widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of gauge scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of gauge scale.<br></br>
        /// Use ui.startAngle to obtain the starting angle of gauge scale.
        /// Use ui.endAngle to obtain the ending angle of gauge scale.<br></br>
        /// Use ui.angle to obtain the angle on the gauge scale at which the label will be located.<br></br>
        /// Use ui.value to obtain the value on the gauge scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// Use ui.width to obtain the width of the label.<br></br>
        /// Use ui.height to obtain the height of the label.<br></br>
        /// Use ui.offsetX to obtain the X offset of the label on the gauge scale.<br></br>
        /// Use ui.offsetY to obtain the Y offset of the label on the gauge scale.
        /// </summary>
		public const string AlignLabel = "alignLabel";		
	}
}