namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by BulletGraph (igBulletGraph widget)
	/// </summary>
	public static class BulletGraphClientEvents
	{
        /// <summary>
        /// Event which is raised when a label of the bullet graph is formatted.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to bullet graph widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of bullet graph scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of bullet graph scale.<br></br>
        /// Use ui.value to obtain the value on the bullet graph scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// </summary>
		public const string FormatLabel = "formatLabel";

        /// <summary>
        /// Event which is raised when a label of the bullet graph is aligned along the scale.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to bullet graph widget.<br></br>
        /// Use ui.actualMinimumValue to obtain the mimimum value of bullet graph scale.<br></br>
        /// Use ui.actualMaximumValue to obtain the maximum value of bullet graph scale.<br></br>
        /// Use ui.value to obtain the value on the bullet graph scale associated with the label.<br></br>
        /// Use ui.label to obtain the string value of the label.
        /// Use ui.width to obtain the width of the label.<br></br>
        /// Use ui.height to obtain the height of the label.<br></br>
        /// Use ui.offsetX to obtain the X offset of the label on the bullet graph scale.<br></br>
        /// Use ui.offsetY to obtain the Y offset of the label on the bullet graph scale.
        /// </summary>
		public const string AlignLabel = "alignLabel";		
	}
}