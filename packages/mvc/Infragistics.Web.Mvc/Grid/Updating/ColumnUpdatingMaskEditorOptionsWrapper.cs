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
	/// Mask editor options for column updating.
	/// </summary>
	public class ColumnUpdatingMaskEditorOptionsWrapper : MaskEditorWrapperBase<MaskEditorModel, ColumnUpdatingMaskEditorOptionsWrapper>
	{
			#region Constructor
			/// <summary>
			/// 
			/// </summary>
		public ColumnUpdatingMaskEditorOptionsWrapper(MaskEditorModel model) : base(null) {
			this.Model = model;
		}
			#endregion
		
	}
}