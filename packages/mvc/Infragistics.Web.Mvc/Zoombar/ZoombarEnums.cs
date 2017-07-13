namespace Infragistics.Web.Mvc
{
	#region enum ZoomableWidgetType
	/// <summary>
	/// Widget types accepted by Zoombar
	/// </summary>
	public enum ZoomableWidgetType
	{
		/// <summary>
		/// The Zoombar will attach to the first widget from the supported ones it finds initialized on the target element
		/// </summary>
		Auto = 1,
		/// <summary>
		/// The Zoombar will attach to the igDataChart control initialized on the target element
		/// </summary>
		IGDataChart = 0
	}
	#endregion
	#region enum ZoomActionType
	/// <summary>
	/// Zoom actions supported by the Zoombar
	/// </summary>
	public enum ZoomActionType
	{
		/// <summary>
		/// The zoom action is applied as the end-user interacts with the zoom window
		/// </summary>
		Immediate = 0,
		/// <summary>
		/// The zoom action is applied after the interaction with the zoom window completes
		/// </summary>
		Deferred = 1
	}
	/// <summary>
	/// Automatic configuration types for the cloned widget
	/// </summary>
	public enum ZoombarCloneConfig
	{
		/// <summary>
		/// Options for initializing the clone will be inferred from the target widget.
		/// Certain properties will be altered to make the clone more suitable for using inside the Zoombar
		/// </summary>
		Auto = 0,
		/// <summary>
		/// No clone of the target widget will be initialized inside the Zoombar.
		/// </summary>
		None = 1
	}
	#endregion
}