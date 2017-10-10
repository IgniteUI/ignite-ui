using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class SpreadsheetController : Controller
    {
		[ActionName("aspnet-mvc")]
		public ActionResult AspNetMvc()
		{ 
			ViewData["spreadsheetSource"] = "../../data-files/statistic.xlsx";
            return View("aspnet-mvc");
        }
    }
}
