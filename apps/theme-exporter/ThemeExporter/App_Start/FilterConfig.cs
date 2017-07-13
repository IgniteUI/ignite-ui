using System.Web;
using System.Web.Mvc;

namespace ThemeExporter
{
	public class FilterConfig
	{
		public static void RegisterGlobalFilters(GlobalFilterCollection filters)
		{
			filters.Add(new RequireHttpsAttribute());
			filters.Add(new HandleErrorAttribute());
		}
	}
}