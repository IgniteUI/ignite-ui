#region using
using System;
using System.Text;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Numeric, currency and percent editor options for column updating.
    /// </summary>
    public class ColumnUpdatingNumericEditorOptionsWrapper : NumericEditorWrapperBase<NumericEditorModel, ColumnUpdatingNumericEditorOptionsWrapper>
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public ColumnUpdatingNumericEditorOptionsWrapper(NumericEditorModel model) : base(null)
        {
            this.Model = model;
        }
        #endregion
    }
}