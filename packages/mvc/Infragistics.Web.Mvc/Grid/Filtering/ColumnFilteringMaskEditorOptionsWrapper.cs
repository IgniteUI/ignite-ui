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
	/// Mask editor options for column filtering.
	/// </summary>
	public class ColumnFilteringMaskEditorOptionsWrapper : MaskEditorWrapperBase<MaskEditorModel, ColumnFilteringMaskEditorOptionsWrapper>
	{
			#region Constructor
			/// <summary>
			/// 
			/// </summary>
		public ColumnFilteringMaskEditorOptionsWrapper(MaskEditorModel model) : base(null) {
			this.Model = model;
		}
			#endregion
		
	}
}