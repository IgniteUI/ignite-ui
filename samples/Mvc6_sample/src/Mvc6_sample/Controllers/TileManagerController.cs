using System.Linq;
using Microsoft.AspNet.Mvc;
using SampleData;

// For more information on enabling MVC for empty projects, visit http://go.microsoft.com/fwlink/?LinkID=397860

namespace Mvc6_sample.Controllers
{
    public class TileManagerController : Controller
    {
        static DataUtil data = new DataUtil();

        // GET: /<controller>/
        public IActionResult Index()
        {
            return View(data.CategoriesAndProducts.AsQueryable());
        }
    }
}
