namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Numeric, currency and percent editor options for column filtering.
	/// </summary>
	public class ColumnFilteringNumericEditorOptionsWrapper : NumericEditorWrapperBase<NumericEditorModel, ColumnFilteringNumericEditorOptionsWrapper>
	{
			#region Constructor
			/// <summary>
			/// 
			/// </summary>
		public ColumnFilteringNumericEditorOptionsWrapper(NumericEditorModel model) : base(null) {
			this.Model = model;
		}
			#endregion
	}
}