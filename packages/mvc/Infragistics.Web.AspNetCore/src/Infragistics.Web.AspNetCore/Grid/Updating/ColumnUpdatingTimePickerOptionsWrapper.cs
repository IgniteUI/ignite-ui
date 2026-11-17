namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Time-picker options for column updating. 
    /// </summary>
    public class ColumnUpdatingTimePickerOptionsWrapper : TimePickerWrapperBase<TimePickerModel, ColumnUpdatingTimePickerOptionsWrapper>
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public ColumnUpdatingTimePickerOptionsWrapper(TimePickerModel model) : base(null) {
			this.Model = model;
		}
        #endregion
    }
}