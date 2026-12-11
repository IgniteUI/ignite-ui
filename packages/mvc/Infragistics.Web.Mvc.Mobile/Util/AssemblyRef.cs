using System;


namespace Infragistics.Web.Mvc
{
	internal class FrameworkAssemblyRef
	{
		public const string BaseResourceName =
			"Infragistics.Web.Mvc.Mobile.Resources.CommonStrings" + ";";
#if JAPANESE
		public const string naKeyString = @"Infragistics\NetAdvantageJP\Net\Full\ASP.NET\CLR2x";
#else
		public const string naKeyString = @"Infragistics\NetAdvantage\Net\Full\ASP.NET\CLR2x";
#endif

	}
}