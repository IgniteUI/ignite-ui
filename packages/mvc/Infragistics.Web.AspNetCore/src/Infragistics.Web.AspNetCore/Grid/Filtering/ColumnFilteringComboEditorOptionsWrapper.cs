namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Combo editor options for column filtering.
	/// </summary>
	public class ColumnFilteringComboEditorOptionsWrapper : ComboWrapper
	{
		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ColumnFilteringComboEditorOptionsWrapper(ComboModel model) 
            : base(null)
		{
			this.Model = model;

            // Z.K June 5th, 2015 Task #194697 Change CompactData by default to be false, not true, in order to retrieve all data
            this.CompactData(false);
		}
		#endregion
	}
}