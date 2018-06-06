namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Checkbox editor options for column filtering.
	/// </summary>
	public class ColumnFilteringCheckBoxEditorOptionsWrapper : CheckBoxEditorWrapperBase<CheckBoxEditorModel, ColumnFilteringCheckBoxEditorOptionsWrapper>
	{
		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		public ColumnFilteringCheckBoxEditorOptionsWrapper(CheckBoxEditorModel model) : base(null)
		{
			this.Model = model;
		}
		#endregion
	}
}