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
	/// Checkbox editor options for column updating.
	/// </summary>
	public class ColumnUpdatingCheckBoxEditorOptionsWrapper : CheckBoxEditorWrapperBase<CheckBoxEditorModel, ColumnUpdatingCheckBoxEditorOptionsWrapper>
	{
		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		public ColumnUpdatingCheckBoxEditorOptionsWrapper(CheckBoxEditorModel model) : base(null)
		{
			this.Model = model;
		}
		#endregion
	}
}