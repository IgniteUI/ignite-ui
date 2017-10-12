namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by igZoombar widget
	/// </summary>
	public static class ZoombarClientEvents
	{
		/// <summary>
		/// Event fired before a zoom action is applied.
		/// Function takes arguments evt and ui.
		/// Use ui.previousZoom.left to get the previous zoom window left position as a fraction of the absolute width of the target.
		/// Use ui.previousZoom.width to get the previous zoom window width as a fraction of the absolute width of the target.
		/// Use ui.newZoom.left to get the new zoom window left position as a fraction of the absolute width of the target.
		/// Use ui.newZoom.width to get the new zoom window width as a fraction of the absolute width of the target.
		/// Use ui.owner to get reference to igZoombar.
		/// </summary>
		public const string ZoomChanging = "zoomChanging";
		/// <summary>
		/// Event fired after a zoom action is applied.		/// Function takes arguments evt and ui.		/// Use ui.previousZoom.left to get the previous zoom window left position as a fraction of the absolute width of the target.		/// Use ui.previousZoom.width to get the previous zoom window width as a fraction of the absolute width of the target.		/// Use ui.newZoom.left to get the new zoom window left position as a fraction of the absolute width of the target.		/// Use ui.newZoom.width to get the new zoom window width as a fraction of the absolute width of the target.
		/// Use ui.owner to get reference to igZoombar.
		/// </summary>
		public const string ZoomChanged = "zoomChanged";
		/// <summary>
		/// Event fired when the user attempts to drag the zoom window.		/// Function takes arguments evt and ui.		/// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.		/// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
		/// Use ui.owner to get reference to igZoombar.
		/// </summary>
		public const string WindowDragStarting = "windowDragStarting";
		/// <summary>
		/// Event fired when the user starts dragging the zoom window.		/// Function takes arguments evt and ui.		/// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.		/// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
		/// Use ui.owner to get reference to igZoombar.
		/// </summary>
		public const string WindowDragStarted = "windowDragStarted";
		/// <summary>
		/// Event fired when the user drags the zoom window.		/// Function takes arguments evt and ui.		/// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.		/// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
		/// Use ui.owner to get reference to igZoombar.
		/// </summary>
		public const string WindowDragging = "windowDragging";
		/// <summary>
		/// Event fired when the user attemtps to stop dragging the zoom window.		/// Function takes arguments evt and ui.		/// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.		/// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
		/// Use ui.owner to get reference to igZoombar.
		/// </summary>
		public const string WindowDragEnding = "windowDragEnding";
		/// <summary>
		/// Event fired when the user stops dragging the zoom window.		/// Function takes arguments evt and ui.		/// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.		/// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
		/// Use ui.owner to get reference to igZoombar.
		/// </summary>
		public const string WindowDragEnded = "windowDragEnded";
		/// <summary>
		/// Event fired when the user resizes the zoom window with the window's handles.		/// Function takes arguments evt and ui.		/// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.		/// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
		/// Use ui.owner to get reference to igZoombar.
		/// </summary>
		public const string WindowResizing = "windowResizing";
		/// <summary>
		/// Event fired after the user resizes the zoom window with the window's handles.		/// Function takes arguments evt and ui.		/// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.		/// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
		/// Use ui.owner to get reference to igZoombar.
		/// </summary>
		public const string WindowResized = "windowResized";
	}
}