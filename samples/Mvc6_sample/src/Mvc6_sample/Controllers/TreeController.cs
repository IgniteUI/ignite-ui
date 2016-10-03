using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNet.Mvc;
using SampleData;
using Infragistics.Web.Mvc;

// For more information on enabling MVC for empty projects, visit http://go.microsoft.com/fwlink/?LinkID=397860

namespace Mvc6_sample.Controllers
{
    public class TreeController : Controller
    {
        static DataUtil data = new DataUtil();

        // GET: /<controller>/
        public IActionResult Index()
        {
            return View(data.Categories.AsQueryable());
        }

        [ActionName("tree-data-on-demand")]
        public JsonResult TreeDataOnDemand(string path, string binding, int depth)
        {
            TreeModel model = new TreeModel();

            switch (depth)
            {
                case 0:
                    model.DataSource = data.CategoriesAndProducts;
                    break;
                default:
                    model.DataSource = data.Categories;
                    break;
            }

            return model.GetData(path, binding);
        }

    }
}
