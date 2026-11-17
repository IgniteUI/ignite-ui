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