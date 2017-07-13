using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	internal interface IEditorModel : IModel
	{
		string ID { get; set; }
		string InputName { get; set; }
		IDictionary<string, object> HtmlAttributes { get; set; }
		string IDPrefix { get; }
		bool IsSpan { get; }
	}
}