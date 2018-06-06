#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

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