namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by Hierarchical Grid Framework (igHierarchicalGrid widget)
	/// </summary>
	public static class HierarchicalGridClientEvents
	{
		/// <summary>
		/// Event which is fired when a hierarchical row is about to be expanded.
		/// Return false in order to cancel row expanding.
		/// Function takes arguments evt and ui.
		/// Use ui.owner to access the hierarchical grid object.
		/// Use ui.parentrow to access the row element for the row that's about to be expanded.
		/// </summary>
		public const string RowExpanding = "rowExpanding";
		/// <summary>
		/// Event which is fired after a hierarchical row has been expanded.
		/// Function takes arguments evt and ui.
		/// Use ui.owner to access the hierarchical grid object.
		/// Use ui.parentrow to access the row element for the row that was expanded.
		/// </summary>
		public const string RowExpanded = "rowExpanded";
		/// <summary>
		/// Event which is fired when a hierarchical row is about to be collapsed.
		/// Return false in order to cancel row collapsing.
		/// Function takes arguments evt and ui.
		/// Use ui.owner to access the hierarchical grid object.
		/// Use ui.parentrow to access the row element for the row that's about to be collapsed.
		/// </summary>
		public const string RowCollapsing = "rowCollapsing";
		/// <summary>
		/// Event which is fired when a hierarchical row has been collapsed.
		/// Function takes arguments evt and ui.
		/// Use ui.owner to access the hierarchical grid object.
		/// Use ui.parentrow to access the row element for the row that was collapsed.
		/// </summary>
		public const string RowCollapsed = "rowCollapsed";
		/// <summary>
		/// Event which is fired when children are about to be populated (Load on demand).
		/// Return false in order to cancel children populating.
		/// Function takes arguments evt and ui.
		///	Use ui.owner to access the hierarchical grid object.
		///	Use ui.parentrow to access the row element for the row that's about to be populated.
		///	Use ui.id to get the data ID of the row.
		/// </summary>
		public const string ChildrenPopulating = "childrenPopulating";
		/// <summary>
		/// Event which is fired when children have been populated (Load on demand).
		/// Function takes arguments evt and ui.
		/// Use ui.owner to access the hierarchical grid object.
		///	Use ui.parentrow to access the row element for the row that was populated.
		///	Use ui.id to get the data ID of the row.
		/// </summary>
		public const string ChildrenPopulated = "childrenPopulated";
	}
}