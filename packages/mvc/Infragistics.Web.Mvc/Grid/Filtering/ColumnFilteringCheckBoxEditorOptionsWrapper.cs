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
	/// Checkbox editor options for column filtering.
	/// </summary>
	public class ColumnFilteringCheckBoxEditorOptionsWrapper : CheckBoxEditorWrapperBase<CheckBoxEditorModel, ColumnFilteringCheckBoxEditorOptionsWrapper>
	{
		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		public ColumnFilteringCheckBoxEditorOptionsWrapper(CheckBoxEditorModel model) : base(null)
		{
			this.Model = model;
		}
		#endregion
	}
}