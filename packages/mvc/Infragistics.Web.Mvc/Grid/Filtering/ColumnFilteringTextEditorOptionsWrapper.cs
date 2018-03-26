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
	/// Text editor options for column filtering.
	/// </summary>
	public class ColumnFilteringTextEditorOptionsWrapper : TextEditorWrapperBase<TextEditorModel, ColumnFilteringTextEditorOptionsWrapper>
	{
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ColumnFilteringTextEditorOptionsWrapper(TextEditorModel model)
			: base(null)
		{
			this.Model = model;
		}
	}
}