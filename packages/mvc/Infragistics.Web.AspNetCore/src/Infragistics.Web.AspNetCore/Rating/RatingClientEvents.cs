namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by Rating (igRating widget)
	/// </summary>
	public static class RatingClientEvents
	{
		/// <summary>
		/// Event which is raised before hover value is changed.<br></br>
		/// If application returns false, then action is canceled and hover value stays unchanged.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.value to get new value.<br></br>
		/// Use ui.oldValue to get old value.
		/// </summary>
		public const string HoverChange = "hoverChange";
		/// <summary>
		/// Event which is raised before (selected) value is changed.<br></br>
		/// If application returns false, then action is canceled and value stays unchanged.<br></br>
		/// Function takes arguments evt and ui.<br></br>
		/// Use ui.value to get new value.<br></br>
		/// Use ui.oldValue to get old value.
		/// </summary>
		public const string ValueChange = "valueChange";
	}
}