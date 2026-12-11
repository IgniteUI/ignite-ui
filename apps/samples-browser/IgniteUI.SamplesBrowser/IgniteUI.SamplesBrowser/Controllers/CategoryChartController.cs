using IgniteUI.SamplesBrowser.Models.Financial;
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using IgniteUI.SamplesBrowser.Models.Repositories;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class CategoryChartController : Controller
    {
        //
        // GET: /CategoryChart/

        [ActionName("aspnet-mvc-helper")]
        public ActionResult AspNetMvcHelper()
        {
            var financialData = new FinancialDataCollection();
            return View("aspnet-mvc-helper", financialData);
        }

    }
}
