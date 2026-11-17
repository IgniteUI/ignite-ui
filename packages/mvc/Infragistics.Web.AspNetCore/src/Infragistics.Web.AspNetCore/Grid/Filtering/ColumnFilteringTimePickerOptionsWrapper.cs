namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Time-picker options for column filtering. 
    /// </summary>
    public class ColumnFilteringTimePickerOptionsWrapper : TimePickerWrapperBase<TimePickerModel, ColumnFilteringTimePickerOptionsWrapper>
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public ColumnFilteringTimePickerOptionsWrapper(TimePickerModel model) : base(null) {
			this.Model = model;
		}
        #endregion
    }
}