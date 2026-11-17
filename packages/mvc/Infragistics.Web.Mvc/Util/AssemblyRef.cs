using System;
using System.Collections.Generic;
using System.Text;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Web.Configuration;


namespace Infragistics.Web.Mvc
{

	internal class FrameworkAssemblyRef
	{
		public const string BaseResourceName =
			"Infragistics.Web.Mvc.Resources.CommonStrings" + ";" +
			"Infragistics.Web.Mvc.Resources.GridStrings" + ";" +
			"Infragistics.Web.Mvc.Resources.ValidatorStrings" + ";";
#if JAPANESE
		public const string naKeyString = @"Infragistics\NetAdvantageJP\Net\Full\ASP.NET\CLR2x";
#else
		public const string naKeyString = @"Infragistics\NetAdvantage\Net\Full\ASP.NET\CLR2x";
#endif

	}
}

