namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by Splitter (igSplitter widget)
	/// </summary>
	public static class SplitterClientEvents
	{
		/// <summary>
        /// Event which is raised after splitter panel is collapsed.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
        /// Use ui.index to obtain the index of collapsed panel.<br></br>
		/// </summary>
		public const string Collapsed = "collapsed";
		/// <summary>
        /// Event which is raised after splitter panel is expanded.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
        /// Use ui.index to obtain the index of expanded panel.<br></br>
		/// </summary>
		public const string Expanded = "expanded";
		/// <summary>
        /// Event which is raised before splitter bar is moved.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
        /// </summary>
		public const string ResizeStarted = "resizeStarted";
		/// <summary>
        /// Event which is raised while splitter bar is moving.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
		/// </summary>
		public const string Resizing = "resizing";
		/// <summary>
        /// Event which is raised after splitter bar is moved.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
		/// </summary>
        public const string ResizeEnded = "resizeEnded";
	}
}