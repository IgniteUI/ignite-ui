namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by Dialog (igDialog widget)
	/// </summary>
	public static class DialogClientEvents
	{
		/// <summary>
		/// Event which is raised before state of dialog was changed.<br></br>
		/// Return false in order to cancel action.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use evt to obtain browser event. That parameter can be null if state was modified from codes.<br></br>
		/// Use ui.owner to obtain reference to igDialog.<br></br>
		/// Use ui.button to obtain name of button, which triggered event. Note: if state was modified from codes, then "button" is undefined.<br></br>
		/// Use ui.oldState to obtain old state of dialog, which can be one of following: "opened", "minimized", "maximized", "closed".<br></br>
		/// Use ui.oldPinned to obtain boolean value of old pin state of dialog.<br></br>
		/// Use ui.action to obtain name of action. That can be one of the following:<br></br>
		/// "open" - request to open dialog<br></br>
		/// "close" - request to close dialog<br></br>
		/// "minimize" - request to minimize dialog<br></br>
		/// "maximize" - request to maximize dialog<br></br>
		/// "restore" - request to restore dialog from minimized or maximized state<br></br>
		/// "pin" - request to pin dialog<br></br>
		/// "unpin" - request to unpin dialog
		/// </summary>
		public const string StateChanging = "stateChanging";
		/// <summary>
		/// Event which is raised after state of dialog was changed.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use evt to obtain browser event. That parameter can be null if state was modified from codes.<br></br>
		/// Use ui.owner to obtain reference to igDialog.<br></br>
		/// Use ui.button to obtain name of button, which triggered event. Note: if state was modified from codes, then "button" is undefined.<br></br>
		/// Use ui.oldState to obtain old state of dialog, which can be one of following: "opened", "minimized", "maximized", "closed".<br></br>
		/// Use ui.oldPinned to obtain boolean value of old pin state of dialog.<br></br>
		/// Use ui.action to obtain name of action. That can be one of the following:<br></br>
		/// "open" - dialog was opened. Note: event is raised before possible "openAnimation" started.<br></br>
		/// "close" - dialog was closed. Note: event is raised before possible "closeAnimation" started.<br></br>
		/// "minimize" - dialog was minimized<br></br>
		/// "maximize" - dialog was maximized<br></br>
		/// "restore" - dialog was restored from minimized or maximized state<br></br>
		/// "pin" - dialog was pinned<br></br>
		/// "unpin" - dialog was unpinned
		/// </summary>
		public const string StateChanged = "stateChanged";
		/// <summary>
		/// Event which is raised after end animation when dialod was closed or opened.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use ui.owner to obtain reference to igDialog.<br></br>
		/// Use ui.action to obtain name of action, which triggered animation.<br></br>
		/// "open" - dialog was opened<br></br>
		/// "close" - dialog was closed
		/// </summary>
		public const string AnimationEnded = "animationEnded";
		/// <summary>
		/// Event which is raised when dialog or its content gets focus.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use evt to obtain browser event.<br></br>
		/// Use ui.owner to obtain reference to igDialog.
		/// </summary>
		public const string Focus = "focus";
		/// <summary>
		/// Event which is raised when dialog or its content loses focus.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use evt to obtain browser event.<br></br>
		/// Use ui.owner to obtain reference to igDialog.
		/// </summary>
		public const string Blur = "blur";
	}
}