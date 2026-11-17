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
    /// Date-time editor and date-picker options for column updating. 
    /// </summary>
    public class ColumnUpdatingDateEditorOptionsWrapper : DateEditorWrapperBase<DateEditorModel, ColumnUpdatingDateEditorOptionsWrapper>
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public ColumnUpdatingDateEditorOptionsWrapper(DateEditorModel model) : base(null) {
			this.Model = model;
		}
        #endregion
    }
}