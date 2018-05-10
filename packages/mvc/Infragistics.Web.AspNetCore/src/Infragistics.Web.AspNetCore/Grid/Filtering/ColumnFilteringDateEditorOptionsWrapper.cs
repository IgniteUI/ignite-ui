namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Date-time editor and date-picker options for column filtering. 
    /// </summary>
    public class ColumnFilteringDateEditorOptionsWrapper : DateEditorWrapperBase<DateEditorModel, ColumnFilteringDateEditorOptionsWrapper>
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public ColumnFilteringDateEditorOptionsWrapper(DateEditorModel model) : base(null) {
			this.Model = model;
		}
        #endregion
    }
}