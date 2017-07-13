namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by Combo (igCombo widget)
	/// </summary>
	public static class FunnelChartClientEvents
	{
		/// <summary>
		/// Event which is raised before data binding.<br></br>
		/// Return false in order to cancel data binding.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to chart widget.<br></br>
		/// Use ui.dataSource to obtain reference to instance of $.ig.DataSource.
		/// </summary>
		public const string DataBinding = "dataBinding";
		/// <summary>
		/// Event which is raised after data binding.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to chart widget.<br></br>
		/// Use ui.data to obtain reference to array actual data which is displayed by chart.<br></br>
		/// Use ui.dataSource to obtain reference to instance of $.ig.DataSource.
		/// </summary>
		public const string DataBound = "dataBound";
		/// <summary>
		/// Event which is raised before tooltip is updated.<br></br>
		/// Return false in order to cancel updating and hide tooltip.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to chart widget.<br></br>
		/// Use ui.text to obtain html of tooltip. Value of that member can be modified. If modified value is null or empty string, then current content of tooltip keeps old value.<br></br>
		/// Use ui.item to obtain reference to item. Value of that member can be modified or replaced by custom item.<br></br>
		/// Use ui.x to obtain left position of tooltip in pixels relative to widget. Value of that member can be modified.<br></br>
		/// Use ui.y to obtain top position of tooltip in pixels relative to widget. Value of that member can be modified.<br></br>
		/// Use ui.element to obtain reference to jquery object which represents tooltip. Value of that member can be replaced by custom element.
		/// </summary>
		public const string UpdateTooltip = "updateTooltip";
		/// <summary>
		/// Event which is raised before tooltip is hidden.<br></br>
		/// Return false in order to cancel hiding and keep tooltip visible.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to chart widget.<br></br>
		/// Use ui.item to obtain reference to item.<br></br>
		/// Use ui.element to obtain reference to jquery object which represents tooltip or value of ui.element from last updateTooltip event. Value of that member can be replaced by custom element.
		/// </summary>
		public const string HideTooltip = "hideTooltip";
		/// <summary>
		/// Event which is raised when a slice is clicked.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to chart widget.<br></br>
		/// Use ui.index to obtain index of clicked slice.<br></br>
		/// Use ui.item to obtain reference to clicked slice item.<br></br>
		/// Use ui.selected to check if slice became selected.
		/// </summary>
		public const string SliceClicked = "sliceClicked";
	}
}