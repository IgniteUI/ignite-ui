#region using
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Checkbox editor options for column updating.
    /// </summary>
    public class ColumnUpdatingCheckBoxEditorOptionsWrapper : CheckBoxEditorWrapperBase<CheckBoxEditorModel, ColumnUpdatingCheckBoxEditorOptionsWrapper>
	{
		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		public ColumnUpdatingCheckBoxEditorOptionsWrapper(CheckBoxEditorModel model) : base(null)
		{
			this.Model = model;
		}
		#endregion
	}
}