using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
	internal interface INumericEditorModel : IEditorModel
	{
		string ServerDecimalSeparator { get; set; }
	}
}