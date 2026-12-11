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
	/// Text editor options for column updating.
	/// </summary>
	public class ColumnUpdatingTextEditorOptionsWrapper : TextEditorWrapperBase<TextEditorModel, ColumnUpdatingTextEditorOptionsWrapper>
	{
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ColumnUpdatingTextEditorOptionsWrapper(TextEditorModel model)
			: base(null)
		{
			this.Model = model;
		}
	}
}