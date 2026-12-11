using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	internal interface INumericEditorModel : IEditorModel
	{
		string ServerDecimalSeparator { get; set; }
	}
}