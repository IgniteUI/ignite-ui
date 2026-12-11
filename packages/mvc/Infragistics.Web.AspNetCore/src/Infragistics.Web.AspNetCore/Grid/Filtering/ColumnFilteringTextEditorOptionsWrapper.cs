namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Text editor options for column filtering.
	/// </summary>
	public class ColumnFilteringTextEditorOptionsWrapper : TextEditorWrapperBase<TextEditorModel, ColumnFilteringTextEditorOptionsWrapper>
	{
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ColumnFilteringTextEditorOptionsWrapper(TextEditorModel model)
			: base(null)
		{
			this.Model = model;
		}
	}
}